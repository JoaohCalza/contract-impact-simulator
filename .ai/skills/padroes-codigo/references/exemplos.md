# Exemplos de código

Modelos para adaptar. Todos rodaram juntos em 29/12/2026, com PostgreSQL 18, PHPUnit, PHPStan nível 7, TypeScript e navegador.

**Contém:** cálculo da jornada; teste com tabela de casos; migration com vigência; consulta por data; Action que busca e calcula; rota da tela; entrada em reais; formatação no React.

## Cálculo da jornada

```php
<?php

declare(strict_types=1);

namespace App\Actions;

use Brick\Math\BigDecimal;
use Brick\Math\RoundingMode;

final class CalcularEfeitoJornadaAction
{
    /**
     * Custo mensal para repor as horas perdidas pelo mesmo custo por hora.
     */
    public function handle(BigDecimal $maoDeObra, BigDecimal $jornadaAntiga, BigDecimal $jornadaNova): BigDecimal
    {
        if ($jornadaAntiga->isLessThanOrEqualTo($jornadaNova)) {
            return BigDecimal::of('0.00');
        }

        return $maoDeObra
            ->multipliedBy($jornadaAntiga->minus($jornadaNova))
            ->dividedBy($jornadaNova, 2, RoundingMode::HalfUp);
    }
}
```

O `if` cobre quem já fazia 40 horas ou menos (EC 141, art. 4º). Sem ele, o custo sairia negativo.

## Teste com tabela de casos

```php
<?php

declare(strict_types=1);

namespace Tests\Unit;

use App\Actions\CalcularEfeitoJornadaAction;
use Brick\Math\BigDecimal;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class CalcularEfeitoJornadaActionTest extends TestCase
{
    #[DataProvider('casosConferidosAMao')]
    public function test_custo_adicional_segue_os_casos_conferidos(string $antiga, string $nova, string $esperado): void
    {
        $custo = (new CalcularEfeitoJornadaAction)->handle(
            BigDecimal::of('70000.00'),
            BigDecimal::of($antiga),
            BigDecimal::of($nova),
        );

        $this->assertSame($esperado, (string) $custo);
    }

    /**
     * @return array<string, array{string, string, string}>
     */
    public static function casosConferidosAMao(): array
    {
        return [
            'sem mudança' => ['44', '44', '0.00'],
            '44 para 42 horas' => ['44', '42', '3333.33'],
            '44 para 40 horas' => ['44', '40', '7000.00'],
            'já fazia 36 horas' => ['36', '40', '0.00'],
        ];
    }
}
```

## Migration com vigência

```php
Schema::ensureExtensionExists('btree_gist');

Schema::create('limites_jornada', function (Blueprint $table) {
    $table->id();
    $table->string('tipo_contrato');
    $table->date('vigencia_inicio');
    $table->date('vigencia_fim')->nullable();
    $table->decimal('horas_semanais', 5, 2);
    $table->string('norma');
    $table->string('artigo');
    $table->string('fonte_url', 500);
    $table->string('situacao');
    $table->date('conferido_em');
    $table->timestamps();

    $table->unique(['tipo_contrato', 'vigencia_inicio']);
});

DB::statement(<<<'SQL'
    ALTER TABLE limites_jornada
    ADD CONSTRAINT limites_jornada_sem_sobreposicao
    EXCLUDE USING gist (
        tipo_contrato WITH =,
        daterange(vigencia_inicio, vigencia_fim, '[]') WITH &&
    )
SQL);
```

- **`tipo_contrato` faz parte da vigência.** Contrato público e privado mudam em datas diferentes. Sem essa coluna, um dos dois sai com a data errada.
- `'[]'` inclui as duas pontas; fim nulo é período aberto. Fim antes do início é recusado pelo `daterange`.
- `btree_gist` permite o `WITH =` em coluna de texto. O dono do banco consegue criar a extensão, sem superusuário.
- Teste as duas recusas do banco: período sobreposto e fim antes do início.

## Consulta pela data do fato

```php
return [
    'tipo_contrato' => TipoContrato::class,
    'vigencia_inicio' => 'immutable_date',
    'vigencia_fim' => 'immutable_date',
    'horas_semanais' => 'decimal:2',
    'situacao' => SituacaoNorma::class,
    'conferido_em' => 'immutable_date',
];
```

```php
/**
 * @param  Builder<LimiteJornada>  $query
 */
#[Scope]
protected function vigenteEm(Builder $query, CarbonImmutable $data, TipoContrato $tipoContrato): void
{
    $query->where('tipo_contrato', $tipoContrato)
        ->whereDate('vigencia_inicio', '<=', $data)
        ->where(fn (Builder $fim) => $fim
            ->whereNull('vigencia_fim')
            ->orWhereDate('vigencia_fim', '>=', $data));
}
```

## Action que busca e calcula

```php
<?php

declare(strict_types=1);

namespace App\Actions;

use App\Data\ResultadoJornada;
use App\Enums\TipoContrato;
use App\Exceptions\ParametroSemVigenciaException;
use App\Models\LimiteJornada;
use Brick\Math\BigDecimal;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\ModelNotFoundException;

final readonly class SimularJornadaAction
{
    public function __construct(private CalcularEfeitoJornadaAction $calcularEfeito) {}

    public function handle(TipoContrato $tipoContrato, BigDecimal $maoDeObra, BigDecimal $jornadaAtual, CarbonImmutable $data): ResultadoJornada
    {
        try {
            $limite = LimiteJornada::query()->vigenteEm($data, $tipoContrato)->sole();
        } catch (ModelNotFoundException $erro) {
            throw new ParametroSemVigenciaException("Não há limite de jornada cadastrado para {$data->format('d/m/Y')}.", previous: $erro);
        }

        $custoAdicional = $this->calcularEfeito->handle(
            maoDeObra: $maoDeObra,
            jornadaAntiga: $jornadaAtual,
            jornadaNova: BigDecimal::of($limite->horas_semanais),
        );

        return new ResultadoJornada(
            custoAdicional: (string) $custoAdicional,
            custoNovo: (string) $maoDeObra->plus($custoAdicional)->toScale(2),
            jornadaNova: $limite->horas_semanais,
            artigo: $limite->artigo,
            fonteUrl: $limite->fonte_url,
            situacao: $limite->situacao,
            conferidoEm: $limite->conferido_em->toDateString(),
        );
    }
}
```

`sole()` transforma "nenhum" e "mais de um" em exceção, em vez de escolher um por acaso. A conta fica em outra Action, testada sem banco.

## Rota da tela

```php
// routes/web.php
Route::get('/jornada', [SimulacaoJornadaController::class, 'create'])->name('jornada.create');
Route::post('/jornada', [SimulacaoJornadaController::class, 'store'])->name('jornada.store');
```

GET e POST no **mesmo endereço**: o POST devolve `Inertia::render()` com o resultado, e recarregar a página volta ao exemplo. Com o POST em outro endereço, recarregar pede um GET que não existe e dá erro 405. Os valores nunca passam pela URL.

## Entrada em reais

```php
protected function prepareForValidation(): void
{
    $valor = $this->input('maoDeObra');

    if (is_string($valor) && str_contains($valor, ',')) {
        $this->merge(['maoDeObra' => str_replace(['R$', '.', ' ', "\u{A0}", ','], ['', '', '', '', '.'], $valor)]);
    }
}
```

Só converte quando há vírgula. "1.500" sem vírgula é ambíguo e cai na regra `decimal:0,2`, que recusa três casas e pede para corrigir.

## Formatação no React

```tsx
/** Decimal com ponto, como sai do PHP. Nunca converta para number. */
export type Decimal = `${number}`;

const reais = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const dataCurta = new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' });

export const formatarReais = (valor: Decimal): string => reais.format(valor);
export const formatarData = (iso: string): string => dataCurta.format(new Date(`${iso}T00:00:00Z`));
```

O `Intl` põe espaço não separável depois de "R$". No teste, compare com `/3\.333,33/` ou normalize o espaço.
