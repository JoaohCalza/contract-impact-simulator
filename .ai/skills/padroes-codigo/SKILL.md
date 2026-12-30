---
name: padroes-codigo
description: "Padrões de código deste projeto: organização, nomes, dinheiro com BigDecimal, parâmetros legais com vigência, validação de entrada, integração externa, React com TypeScript e Inertia, migrations, testes e commits. Use ao criar, alterar, revisar ou refatorar qualquer arquivo PHP, TypeScript, migration, seeder ou teste, mesmo em mudança pequena."
---

# Padrões de código

Complementa `laravel-best-practices`, `testing-best-practices` e `inertia-react-development`. Em conflito, vale este arquivo.

Código pronto para copiar de migration com vigência, consulta, cálculo, teste e formatação no React: [references/exemplos.md](references/exemplos.md).

## Organização

```
app/Actions/SimularImpactoAction.php
app/Data/ResultadoSimulacao.php
app/Http/Controllers/SimulacaoController.php
app/Http/Requests/SimularImpactoRequest.php
resources/js/pages/inicio.tsx
resources/js/componentes/linha-do-tempo.tsx
```

- **Controller** recebe e responde. A regra fica em **Action**, com um método público `handle()`.
- **Form Request** valida. Um DTO `readonly` leva o resultado para a página.
- A Action de cálculo recebe os parâmetros legais prontos. Quem busca no banco é outra classe. Assim a conta é testada sem banco e a fórmula fica legível.
- Integração externa fica atrás de interface, com implementação falsa para os testes.
- Não crie repositório, interface ou camada genérica sem um segundo uso real.

## Nomes

O padrão é **camelCase** em tudo que é variável, função, método, parâmetro, propriedade, prop e chave de JSON, no PHP e no TypeScript.

| O que | Formato | Exemplo |
| --- | --- | --- |
| Variável, função, método, propriedade, parâmetro | camelCase | `$custoAdicional`, `calcularCusto()` |
| Hook e função que trata evento | camelCase com `use` / `ao` | `useSimulacao`, `aoEnviar` |
| Prop, chave de JSON, nome de campo do formulário | camelCase | `maoDeObra`, `errors.maoDeObra` |
| Classe, enum, caso de enum, componente, tipo | PascalCase | `SimularImpactoAction`, `TipoContrato::Publico`, `LinhaDoTempo` |
| Constante de classe no PHP | MAIÚSCULAS_COM_TRAÇO | `CASAS_DECIMAIS` |

Exceções, porque a ferramenta espera outro formato:

| O que | Formato | Motivo |
| --- | --- | --- |
| Tabela e coluna | snake_case, tabela no plural | Convenção do Eloquent e do PostgreSQL |
| Atributo do model | O nome da coluna: `$limite->horas_semanais` | É a coluna. Passe para camelCase ao montar o DTO |
| Método de teste do PHPUnit | `test_custo_sobe_com_jornada_menor` | O Pint reescreve camelCase para snake_case |
| Arquivo React, rota e URL | minúsculas com hífen | `linha-do-tempo.tsx` |
| Chave de `config/` e `.env` | snake_case / MAIÚSCULAS | Convenção do Laravel |

**A troca de formato acontece em um lugar só:** entre o banco e o DTO. O navegador nunca vê snake_case, e não existe função que converte chaves de objeto.

- Sigla conta como palavra: `aliquotaCbs`, `calcularIbs`. Não `aliquotaCBS`.
- Termos do negócio em português, sem acento: `Jornada`, `Vigencia`. Termos técnicos em inglês: `Action`, `Controller`, `Request`.
- Booleano se lê como afirmação: `estaVigente`, `temRedutor`.
- O nome diz a unidade quando ela não é óbvia: `horasSemanais`, `percentualRedutor`.
- Sem abreviação: `valor`, não `vlr`. Opção fixa é `enum` do PHP com valor em string.

## Dinheiro e arredondamento

- Banco: `decimal(15,2)` para valor e `decimal(9,6)` para percentual. Percentual fica como fração (`0.104000` para 10,4%), sempre.
- PHP: `BigDecimal`, criado de string. `float`, `round()` e `number_format()` ficam fora de cálculo.
- Todo arquivo que mexe com dinheiro começa com `declare(strict_types=1);`. Sem isso, `BigDecimal::of(3333.33)` devolve `3333`: o PHP converte o `float` para inteiro e só emite um aviso de depreciação.
- Multiplique tudo antes, divida uma vez no fim e escreva o arredondamento: `->dividedBy($jornadaNova, 2, RoundingMode::HalfUp)`. Sem o modo, a divisão que não fecha lança exceção.
- Não arredonde fator intermediário. Com 44 ÷ 42 em 4 casas, R$ 3.333,33 vira R$ 3.332,00.
- Total é a soma das parcelas já arredondadas, para a tela fechar quando a pessoa somar à mão.

## Entrada

- Valor em dinheiro: `['required', 'decimal:0,2', 'gt:0', 'max:…']`. Não use `numeric` sozinho: ele aceita `1e5000`, e o `BigDecimal` expande todos os zeros.
- "R$ 100.000,00" vira `100000.00` em **um** lugar, o `prepareForValidation()` do Form Request. O texto original volta para a tela se houver erro.
- Depois da validação use só `$request->validated()`.
- Toda regra tem mensagem em português no `messages()`. O projeto não tem pasta `lang/`, então a que faltar aparece em inglês.

## Parâmetros legais

Uma tabela por tipo de regra, com `tipo_contrato` quando a data depende dele, e pelo menos: `vigencia_inicio`, `vigencia_fim`, valores, `norma`, `artigo`, `fonte_url`, `situacao`, `conferido_em`.

- `situacao` separa o que é definitivo do que é provisório. Hoje dependem de decisão sem fim o início da CBS e o prazo do aditivo público, e a tela precisa avisar.
- As duas pontas da vigência entram no período. `vigencia_fim` nula é "sem fim definido".
- O cálculo busca pela data do fato, nunca por "o mais recente" nem por `latest()`.
- Sem parâmetro vigente, o cálculo para com exceção própria. Não use valor padrão nem o último conhecido.
- Uma restrição `EXCLUDE` com `daterange` impede vigências sobrepostas no PostgreSQL.
- Os valores entram por seeder versionado e repetível (`updateOrCreate`), para quem clonar ter tudo pronto.
- "Hoje" é no fuso de Brasília. O `config/app.php` está em UTC, então `today()` muda de dia às 21h: use `CarbonImmutable::today('America/Sao_Paulo')`.

## Integração externa

- URL e tempo limite em `config/services.php`; `env()` só dentro de `config/`.
- `connectTimeout()` e `timeout()` explícitos. Repita só em falha de conexão.
- Confira o conteúdo da resposta, não só o status. A calculadora da Receita responde 200 com item errado.
- Falha vira exceção do domínio e mensagem clara. O imposto aparece como "não calculado", nunca como zero.
- Nos testes, `Http::preventStrayRequests()`.

## React e TypeScript

- Página em `resources/js/pages`, uma por rota. GET e POST da mesma tela usam o mesmo endereço.
- Layout comum entra pelo `layout` do `createInertiaApp`, em `app.tsx`. Usado dentro da página, ele é recriado a cada navegação e perde foco e estado.
- Dado digitado que precisa ir para outra tela fica na memória do layout. Não vai para a URL, `localStorage` nem banco sem decisão da pessoa: a promessa é não guardar.
- Pedaço reutilizado ou grande vira componente.
- Peça visual repetida (botão, campo, valor em reais) segue a skill `design-system`.
- Componente é função com props tipadas. Sem `any` e sem `as` para calar o compilador; dado de fora é `unknown` até ser conferido.
- O tipo das props da página espelha o DTO do PHP. Mudou um, mude o outro no mesmo commit.
- Formulário usa `useForm` do Inertia. O erro de validação vem do Laravel.
- Estado que dá para calcular na renderização não vira `useState` nem `useEffect`.
- O React não faz conta com dinheiro nem usa `Number()` ou `parseFloat()` em valor. Recebe texto (`"3333.33"`) e passa o texto direto ao `Intl.NumberFormat`, que aceita sem virar `float`.
- Data sem hora (`"2027-03-01"`) não passa por `new Date()` sem fuso: no Brasil ela aparece como 28/02. Formate com `timeZone: 'UTC'`.
- Inertia 3 não traz Axios. Ignore exemplo que dependa dele.
- Biblioteca nova só com motivo escrito: cada uma pesa na página, na manutenção e na segurança.

## Testes

- PHPUnit, com o nome dizendo a regra: `test_jornada_de_quarenta_horas_custa_mais`.
- Cálculo tem tabela de casos com `DataProvider`, incluindo os conferidos à mão na skill de domínio. O valor esperado é texto escrito no teste, nunca recalculado com a mesma fórmula.
- Toda vigência tem teste na véspera, no dia e sem parâmetro.
- Compare dinheiro como texto com `assertSame('3333.33', …)`.
- Testes com banco rodam em PostgreSQL (`contract_impact_teste`), porque o SQLite não guarda decimal exato nem tem `EXCLUDE`.
- React: Vitest com Testing Library, em `resources/js/testes`. Teste o que a pessoa vê e faz, não o estado interno.
- Teste que falha é corrigido. Não se apaga nem se ignora.

## Antes de entregar

1. `composer check` e `npm run check` passaram, e você leu a saída. Se não deu para rodar, diga qual e por quê.
2. Nenhum valor legal ficou no código: procure por `0.104`, `42`, `2027` no que mudou.
3. O diff só tem o que foi pedido.
4. Mudou o que a pessoa vê ou o resultado de uma conta? Passe a skill `qa` antes de dizer que terminou.

## Commits

Mensagem no imperativo e em português, com o motivo no corpo quando não for óbvio. Um assunto por commit.
