# Acórdão TCU 3.290/2026: efeito da CBS no preço

Plenário, 02/12/2026, relator Benjamin Zymler, processo TC 021.739/2026-9. Acórdão, voto e apêndices lidos em 29/12/2026 na [pesquisa do TCU](https://pesquisa.apps.tcu.gov.br/documento/acordao-completo/3290/2026/Plen%C3%A1rio).

**Contém:** o que o acórdão vale; regras; fórmula; casos do próprio TCU; o que muda com as alíquotas do Senado.

## O que ele é

- Referência **provisória** de fiscalização para serviço terceirizado, com ou sem dedicação exclusiva de mão de obra (itens 9.1.2 e 9.1.2.1). Outra metodologia é aceita se estiver fundamentada (9.1.2.2).
- Só para contrato público. Não cobre concessão, PPP nem BDI de obra.
- Compara o preço de 2026 com o que pagaria o mesmo serviço em 2027, com o resto igual.

## Regras que afetam o simulador

| Situação | Resultado |
| --- | --- |
| Lucro real, PIS/Cofins não cumulativo | O preço tende a **cair**: 3,53% a 4,19%, ou 3,81% a 4,48% se o município tira IBS/CBS da base do ISS |
| Lucro presumido, cumulativo, sem materiais | O preço sobe até 2,43% (ou 2,12%) |
| Lucro presumido com mais materiais | O aumento diminui e vira queda a partir de 32,71% de materiais (ou 28,70%) |
| Vigilância privada no lucro real | Pode ser cumulativa: pergunte o regime do **PIS/Cofins**, não só o do lucro |
| Simples Nacional que continua no Simples | Em regra, sem reequilíbrio pela CBS |
| Estatal e Sistema S | Sem o redutor de compras públicas; a tabela do TCU não serve |

Os percentuais usam as alíquotas que o TCU **estimou**, diferentes das que o Senado fixou.

## Fórmula

Entradas: preço de 2026 (`PV26`), regime do PIS/Cofins, percentual do custo direto que gera crédito (`MAT`), `ISS`, `ICMS` médio das compras, multiplicador de despesas e lucro (`K`), alíquota IBS+CBS da venda (`saida`) e das compras (`compra`).

```
subtotal = PV26 × (1 − ISS) × (1 − PISCofins)          PISCofins: 0,0365 cumulativo; 0,0925 não cumulativo

CD (cumulativo)      = subtotal ÷ K
CD (não cumulativo)  = subtotal ÷ (K − MAT × (1 − ICMS) × 0,0925)

crédito27 = CD × MAT × (1 − ICMS) × compra ÷ (1 + compra)
base27    = CD × K − crédito27

PV27, IBS/CBS dentro da base do ISS = base27 × (1 + saida) ÷ (1 − ISS)
PV27, IBS/CBS fora da base do ISS   = base27 × (1 + (1 − ISS) × saida) ÷ (1 − ISS)

variação = PV27 ÷ PV26 − 1
```

As expressões aparecem como imagem na versão consultada. Foram remontadas a partir do texto e conferidas contra os números do TCU, nas 6 casas decimais.

Se o município não definiu a base do ISS, mostre os dois resultados. É o que o próprio voto recomenda.

## Casos do TCU para teste

`PV26` = R$ 1.000.000,00, `K` = 1,15, `ICMS` = 18%, `ISS` = 5%, `compra` = 11,3%, `saida` = 6,3054% (11,3% com redutor de 44,2%):

| Regime | MAT | ISS com IBS/CBS | ISS sem IBS/CBS |
| --- | --- | --- | --- |
| Cumulativo | 0% | +2,425253% | +2,121490% |
| Cumulativo | 10% | +1,683761% (R$ 1.016.837,61) | +1,382198% (R$ 1.013.821,98) |
| Cumulativo | 50% | −1,282206% | −1,574973% |
| Não cumulativo | 0% | −3,527850% | −3,813957% |
| Não cumulativo | 10% | −3,590360% (R$ 964.096,40) | −3,876282% (R$ 961.237,18) |

Valores intermediários do caso cumulativo de 10%: CD = 795.934,78 e crédito = 6.626,35. No não cumulativo: CD = 754.651,33 e crédito = 6.282,66.

## Com as alíquotas fixadas pelo Senado

A Resolução 61/2026 fixou 10,5% e redutor de 39,7%. O item 9.1.3 manda atualizar as tabelas, e nenhuma versão nova foi encontrada. **Conta nossa**, com a mesma fórmula, `compra` = 10,5% e `saida` = 10,5% × (1 − 39,7%) = 6,3315%:

| Regime | MAT | ISS com IBS/CBS | ISS sem IBS/CBS |
| --- | --- | --- | --- |
| Cumulativo | 0% | +2,450400% | +2,145380% |
| Cumulativo | 10% | +1,756245% | +1,453292% |
| Não cumulativo | 0% | −3,504164% | −3,791456% |
| Não cumulativo | 10% | −3,521636% | −3,808876% |

A resolução fala do redutor sobre a **CBS**. Se ele não alcançar o IBS de 0,1%, `saida` vira 6,3712% e os resultados sobem perto de 0,04 ponto. Mostre como estimativa e guarde qual leitura foi usada.

## Na tela

- "Pode subir ou cair" vem antes do número: no lucro real, o reequilíbrio pode **reduzir** o preço.
- Diga "estimativa pelo método provisório do TCU", com o link.
- A alíquota sai da tabela com vigência, nunca deste arquivo.
