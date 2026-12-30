# Armadilhas deste projeto

Conferido em 29/12/2026 no código instalado.

A pergunta é sempre a mesma: **alguém com pressa, copiando o exemplo ao lado, consegue errar sem perceber?** Se sim, mude o desenho. Comentário e documentação não contam como correção.

**Contém:** armadilhas confirmadas; perguntas por tipo de código; formato do relato.

## Armadilhas confirmadas

| Onde | O erro fácil | O que acontece | Desenho que evita |
| --- | --- | --- | --- |
| `BigDecimal::of($x)` | Passar `float` | Sem `strict_types`, `3333.33` vira `3333`, só com aviso de depreciação | `declare(strict_types=1)`; a Action recebe `BigDecimal`, não `string\|float` |
| `dividedBy($n, 2)` | Esquecer o arredondamento | Exceção só quando a conta não fecha. O teste com número redondo passa | Sempre `RoundingMode::HalfUp`; caso de teste que não fecha |
| `handle($maoDeObra, $antiga, $nova)` | Trocar duas jornadas de lugar | Tipos iguais, nenhum erro; o custo vira zero | Argumentos nomeados ou DTO |
| Parâmetro legal | `latest()->first()` | Usa a regra de 2027 em fato de 2026 | Método único que exige a data |
| Parâmetro legal | Tabela sem o período | `null`, `?? 0`, e o contrato parece não mudar | `sole()` e exceção do domínio |
| Vigência | Ponta do período | 16/12/2026 cai nos dois períodos ou em nenhum | `EXCLUDE` no banco; teste na véspera e no dia |
| `today()` | Fuso UTC | A regra muda às 21h de Brasília | Data do fato vem do formulário; "hoje" com fuso explícito |
| Calculadora da Receita | Conferir só o status 200 | Item errado passa como calculado | A implementação confere `estadoItem` e lança exceção |
| Calculadora da Receita | `aliquotasNominais` com qualquer número | Aceita 104% sem reclamar | Alíquota só entra por tipo próprio, vindo da tabela |
| Percentual | 10,4 ou 0,104 | Resultado 100 vezes maior | Uma representação (fração) e faixa conferida no construtor |
| Contrato público ou privado | Padrão "privado" sem perguntar | Data e alíquota erradas, sem aviso | Campo obrigatório, sem valor padrão escondido |
| `compose.yml` | Pôr `DB_*` em `environment` | Os testes apagam o banco de desenvolvimento | Manter o comentário do arquivo; banco de teste com outro nome |
| Vigência | Tabela sem `tipo_contrato` | Contrato público recebe a data do privado, meses antes | Tipo na chave, no `EXCLUDE` e obrigatório na consulta |
| Layout do Inertia | Usar `<Moldura>` dentro da página | Foco e estado se perdem a cada tela, sem erro | `layout` do `createInertiaApp` |
| Botão durante o envio | `disabled={processing}` | O foco volta ao topo da página | `aria-disabled`, com o envio repetido barrado |
| Rota do formulário | POST em endereço sem GET | Recarregar dá 405 | GET e POST no mesmo endereço |
| Situação da norma | Mostrar data provisória como certa | A pessoa planeja com prazo que pode cair | `situacao` obrigatória no DTO; a tela não monta a data sem ela |

## Perguntas por tipo de código

**Action e DTO**
- Dá para trocar dois argumentos e continuar compilando?
- O que acontece com zero, negativo, vazio e valor enorme?
- "Não calculado" e "calculado, deu zero" são estados diferentes no tipo?

**Interface de integração**
- Quem chama consegue ignorar a falha? Exceção não se ignora por esquecimento; `null` e `false`, sim.
- A implementação falsa também falha, para o teste cobrir esse caminho?

**Configuração**
- Valor ausente ou escrito errado para a aplicação ou desliga a proteção em silêncio?
- Tempo limite zero significa "sem limite"? No cliente HTTP do Laravel, sim.
- Uma combinação de duas opções válidas é perigosa?

**Tabela e seeder**
- O banco recusa o estado inválido ou só o PHP?
- Rodar o seeder duas vezes muda alguma coisa?

## Formato do relato

```markdown
### [O erro fácil, em uma frase] (gravidade)
- **Onde:** `app/…:linha`
- **Uso errado:** [código curto que alguém escreveria]
- **Resultado:** [o que acontece e se alguém percebe]
- **Mudança:** [tipo, restrição ou assinatura que torna o erro impossível ou barulhento]
```

Gravidade: **alta** se o erro é silencioso e muda um número na tela; **média** se é barulhento mas provável; **baixa** se exige intenção. Prefira, nesta ordem: impossível de escrever, recusado pelo banco ou pelo PHPStan, exceção na hora, aviso.
