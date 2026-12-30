---
name: padroes-codigo
description: "Padrões de código deste projeto: organização, nomes, dinheiro, parâmetros legais com vigência, React com TypeScript e Inertia, migrations e testes. Use ao criar ou alterar qualquer model, migration, action, controller, página ou componente React, enum ou teste."
---

# Padrões de código

Complementa `laravel-best-practices`. Em conflito, vale este arquivo.

## Organização

```
app/Actions/SimularImpactoAction.php
app/Http/Controllers/SimulacaoController.php
app/Http/Requests/SimularImpactoRequest.php
resources/js/pages/inicio.tsx
resources/js/componentes/linha-do-tempo.tsx
```

- **Controller** recebe e responde. A regra fica em **Action**, com um método público `handle()`.
- **Form Request** valida. Um DTO `readonly` leva o resultado para a página.
- Integração externa fica atrás de interface, com implementação falsa para os testes.
- Não crie repositório, interface ou camada genérica sem um segundo uso real.

## React e TypeScript

- Página em `resources/js/pages`, uma por rota. Pedaço reutilizado ou grande vira componente.
- Componente é função com props tipadas. Sem `any`; dado de fora é `unknown` até ser conferido.
- O tipo das props da página espelha o DTO do PHP. Mudou um, mude o outro no mesmo commit.
- Formulário usa `useForm` do Inertia. O erro de validação vem do Laravel.
- Estado que dá para calcular na renderização não vira `useState` nem `useEffect`.
- O React não faz conta com dinheiro. Recebe texto (`"3333.33"`) e formata com `Intl.NumberFormat('pt-BR')` só para exibir.
- Biblioteca nova só com motivo escrito: cada uma pesa na página e na manutenção.

## Nomes

- Termos do negócio em português, sem acento: `Jornada`, `Contrato`, `Vigencia`.
- Termos técnicos em inglês: `SimularImpactoAction`, `SimulacaoController`.
- Arquivo React em minúsculas com hífen; componente em PascalCase.
- Tabelas e colunas em português, plural e snake_case.
- Opção fixa é `enum` do PHP com valor em string.

## Dinheiro e arredondamento

- Banco: `decimal(15,2)` para valor e `decimal(9,6)` para percentual.
- PHP: `BigDecimal`, criado a partir de string. `float`, `round()` e `number_format()` ficam fora de cálculo.
- Escreva o modo de arredondamento em toda divisão e arredonde só no resultado final.

## Parâmetros legais

Uma tabela por tipo, com pelo menos: `vigencia_inicio`, `vigencia_fim`, valores, `norma`, `fonte_url`, `conferido_em`.

- O cálculo busca pela data do fato, nunca por "o mais recente".
- Se não houver parâmetro vigente, o cálculo para com erro claro.
- Uma restrição `EXCLUDE` com `daterange` impede vigências sobrepostas no PostgreSQL.
- Os valores entram por seeder versionado, para quem clonar ter tudo pronto.

## Testes

- PHPUnit, com o nome dizendo a regra: `test_jornada_de_40_horas_nao_tem_acrescimo`.
- Cálculo tem tabela de casos com `DataProvider`, incluindo os conferidos à mão na skill.
- Testes com banco rodam em PostgreSQL (`contract_impact_teste`), porque o SQLite não guarda decimal exato.
- React: Vitest com Testing Library, em `resources/js/testes`. Teste o que a pessoa vê e faz, não o estado interno.
- Teste que falha é corrigido. Não se apaga nem se ignora.

## Commits

Mensagem no imperativo e em português, com o motivo no corpo quando não for óbvio. Um assunto por commit.
