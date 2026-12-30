# PHP 8 e Laravel 13

Escrito para este projeto em 29/12/2026. Itens marcados com ✔ foram conferidos no código de `vendor/` (Laravel 13.50, Inertia 3.8).

**Contém:** o que o framework já faz; o que relatar; CSP; limite de uso; integração externa; erros; busca rápida.

## O que o framework já protege

| Risco | Proteção | Quando deixa de valer |
| --- | --- | --- |
| SQL | Eloquent e query builder ligam **valores** | `DB::raw`, `whereRaw`, `orderByRaw`, `selectRaw`, `DB::statement` com texto montado; nome de coluna vindo do usuário |
| XSS no Blade | `{{ }}` escapa HTML | `{!! !!}`; valor dentro de `<script>`, `style` ou `href` |
| XSS nas props do Inertia | JSON em `<script type="application/json">` com `<` e `>` escapados ✔ | `{!! json_encode($x) !!}` escrito à mão |
| CSRF | `PreventRequestForgery` no grupo `web`: aceita `Sec-Fetch-Site: same-origin` ou token válido ✔ | Rota excluída, rota fora do grupo `web`, `GET` que altera dado, `allowSameSite` com subdomínio não confiável |
| Atribuição em massa | `$fillable` | `$guarded = []`, `forceFill()`, `$request->all()` |
| Cookie | Criptografado e assinado, `HttpOnly`, `SameSite=Lax` ✔ | Cookie na lista de exceção; `secure` sem HTTPS configurado |

O CSRF **não roda nos testes** ✔. Teste verde não prova que a rota está protegida.

## Relate

```php
// SQL: crítica
DB::select("SELECT * FROM limites WHERE norma = '{$request->norma}'");
Limite::query()->orderBy($request->input('ordem'));           // coluna escolhida pelo usuário

// Correção: ligar o valor e escolher a coluna em lista fechada
DB::select('SELECT * FROM limites WHERE norma = ?', [$request->validated('norma')]);
'ordem' => ['required', Rule::in(['vigencia_inicio', 'norma'])],

// Execução: crítica
unserialize($request->input('dados'));
Process::run("pdftotext {$arquivo}");                         // passe um array de argumentos
view($request->input('pagina'));

// Requisição para onde o usuário mandar: alta
Http::get($request->input('url'));

// Redirecionamento aberto: média
return redirect($request->input('voltar'));                   // use redirect()->route()

// Arquivo fora da pasta: alta
Storage::get('modelos/'.$request->input('nome'));             // escolha por identificador em lista fechada

// Vazamento: alta neste projeto
Log::info('simulacao', $request->all());
return response()->json(['erro' => $e->getMessage()]);
```

## PHP 8: o que mudou nas dicas antigas

- `strcmp([], 'a')` lança `TypeError`; não retorna mais `null`.
- `'abc' == 0` é falso. Mas `'0e123' == '0e456'` **ainda é verdadeiro**: compare com `===` e segredo com `hash_equals()`.
- `random_int()` e `Str::random()` para valor secreto; `rand()`, `mt_rand()` e `uniqid()` são previsíveis.

## Content Security Policy

O Laravel põe o nonce nas tags do `@vite`, mas o cabeçalho é nosso:

```php
public function handle(Request $request, Closure $next): Response
{
    $nonce = Vite::useCspNonce();

    $response = $next($request);
    $response->headers->set('Content-Security-Policy', implode('; ', [
        "default-src 'self'",
        "script-src 'self' 'nonce-{$nonce}'",
        "style-src 'self' 'nonce-{$nonce}'",
        "img-src 'self' data:",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
        "frame-ancestors 'none'",
    ]));

    return $response;
}
```

- Aplique só no build de produção: o servidor do Vite usa outra origem, WebSocket e estilo embutido.
- `@viteReactRefresh` só existe em desenvolvimento.
- Atributo `style` escrito no HTML é bloqueado por essa política. O React define estilo pelo DOM, o que é permitido.
- A barra de progresso do Inertia injeta CSS. Teste no navegador e, se falhar, configure o nonce dela em vez de liberar `'unsafe-inline'`.
- Comece com `Content-Security-Policy-Report-Only` e olhe o console.

## Limite de uso

```php
RateLimiter::for('simulacao', fn (Request $request) => Limit::perMinute(30)->by($request->ip()));

Route::post('/simulacao', SimulacaoController::class)->middleware('throttle:simulacao');
```

Atrás de proxy, `ip()` devolve o endereço do proxy, e um visitante bloqueia todos. Configure `trustProxies(at: [...])` em `bootstrap/app.php` com os endereços reais. `at: '*'` deixa qualquer um forjar o IP se a aplicação também for acessível direto.

## Integração externa

- Endereço só de `config()`. `connectTimeout()` e `timeout()` sempre.
- Não desligue a conferência de certificado (`withoutVerifying()`).
- Trate a resposta como entrada: valide antes de usar.
- Não envie valor do contrato para fora da rede do Docker.

## Erro que falha aberto (A10:2025)

```php
// ERRADO: calculadora fora do ar vira "sem imposto"
try { $imposto = $calculadora->calcular($entrada); } catch (Throwable) { $imposto = BigDecimal::zero(); }

// CERTO: o resultado diz que falta uma parte
try {
    $imposto = ResultadoImposto::calculado($calculadora->calcular($entrada));
} catch (CalculadoraIndisponivel $e) {
    report($e);
    $imposto = ResultadoImposto::naoCalculado();
}
```

Procure `catch` vazio, `?? 0`, `?: 0`, `rescue()` e `optional()` em volta de valor do contrato.

## Busca rápida

```bash
grep -rnE "DB::(raw|statement|unprepared)|(where|orderBy|select|having)Raw\(" app database
grep -rnE "\{!!|dangerouslySetInnerHTML|innerHTML|insertAdjacentHTML" resources
grep -rnE "unserialize\(|eval\(|shell_exec|proc_open|passthru|Process::(run|start)" app
grep -rnE "request\(\)->all\(|\\\$request->all\(|forceFill|guarded\s*=\s*\[\]" app
grep -rnE "Log::|logger\(|dump\(|dd\(|console\.log" app resources/js
grep -rnE "withoutVerifying|preventRequestForgery|validateCsrfTokens|trustProxies|withoutMiddleware" app bootstrap routes
grep -rnE "catch \([^)]*\) ?\{ ?\}|\?\? ?0|\?: ?0|rescue\(" app
```

Resultado de busca é ponto de partida, não achado.
