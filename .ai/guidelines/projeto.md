# Contract Impact Simulator

Simulador que mostra quanto a escala 5x2 (EC 141/2026) e a reforma tributária mudam no custo de um contrato de prestação de serviço. É um projeto de estudo e portfólio: pequeno, acabado e fácil de rodar vale mais que completo.

## Decisões tomadas

- **Laravel + React + TypeScript com Inertia 3**, em um repositório só. Sem API separada, sem Livewire.
- **Sem login e sem dado pessoal.** Os exemplos são fictícios. Nada do que a pessoa digita vai para log ou serviço externo.
- **O cálculo fica no Laravel**, em Action testada. O React mostra e coleta; não refaz conta.
- **Imposto não é reescrito aqui.** CBS e IBS saem da calculadora aberta da Receita Federal, atrás de uma interface.
- **Jornada e imposto são contas separadas**, na tela e no código, para nunca somar o mesmo custo duas vezes.
- **Uma tela principal.** Recurso novo só entra se ajudar a responder "o contrato ainda fecha a conta?".

## Regras que não se negociam

1. **Nenhum valor legal no código.** Jornada, alíquota e data ficam em tabela com vigência, norma e link da fonte.
2. **Dinheiro nunca é `float`.** `decimal` no banco, `Brick\Math\BigDecimal` no PHP e texto no JSON enviado ao React.
3. **Todo valor se explica.** O resultado leva entradas, fórmula, norma e fonte, e a tela abre isso em um clique.
4. **Norma não se responde de memória.** Consulte a fonte oficial e cite artigo e data. Se não achar, diga que não achou.
5. **A tela diz que é simulação educativa** e que não substitui contador nem advogado.

## Etapas

1. Cálculo do efeito da jornada (44, 42 e 40 horas), com casos conferidos à mão.
2. Tela com o resultado e o "ver a conta".
3. Efeito do imposto, pela calculadora da Receita.
4. Linha do tempo de 2026 a 2033, GIF no README e testes automáticos no GitHub.

## Qual skill usar

| Tarefa | Skill |
| --- | --- |
| Regra da 5x2, reequilíbrio de contrato, fórmula da jornada | `reequilibrio-contratos` |
| CBS, IBS e calculadora da Receita | `reforma-tributaria`; para o texto da lei, `legislacao-reforma-tributaria` |
| Código PHP, banco, React ou testes | `padroes-codigo`, junto com `laravel-best-practices` e `testing-best-practices` |
| Qualquer tela | `interface-produto`, depois `frontend-design`; para revisar, `web-design-guidelines` |
| Procurar falhas | `security-review-owasp`; para desenho de API e configuração, `sharp-edges` |

Quando uma skill de terceiros contrariar este arquivo ou uma skill do projeto, vale a do projeto.

As skills ficam em `.ai/skills`. Edite sempre lá e rode `php artisan boost:update`.

## Comandos

PHP, Composer e npm rodam no Docker:

```bash
docker compose exec app php artisan ...
docker compose exec app composer check   # estilo, análise estática e testes do PHP
docker compose exec vite npm run check   # tipos, testes e build do React
```

## Antes de dizer que terminou

- Os dois `check` passaram, e você leu a saída.
- Regra legal nova tem fonte oficial e um caso conferido à mão.
- Tela nova foi aberta no navegador em celular e computador.
