---
name: reequilibrio-contratos
description: "Regras, fórmulas, prazos e casos conferidos do simulador: efeito da escala 5x2 (EC 141/2026, 42 e 40 horas) no custo da mão de obra, diferença entre contrato público e privado, reequilíbrio econômico-financeiro, aditivo e método do TCU para a CBS (Acórdão 3.290/2026). Use ao criar, mudar, testar ou explicar qualquer cálculo, premissa, prazo ou data da linha do tempo, mesmo que o pedido só fale em 'custo do contrato', 'jornada', '12x36' ou 'planilha'."
---

# Reequilíbrio de contratos

Conferido em 29/12/2026. A norma mudou várias vezes entre outubro e dezembro de 2026: antes de programar uma regra, veja se a data desta página ainda serve.

| Precisa de | Leia |
| --- | --- |
| Texto da emenda, liminar e resultado no STF | [references/ec-141-2026.md](references/ec-141-2026.md) |
| Limite por período, folgas, 12x36, divisor do salário-hora | [references/limites-jornada.md](references/limites-jornada.md) |
| Efeito da CBS no preço de contrato público, com fórmula e casos | [references/tcu-acordao-3290.md](references/tcu-acordao-3290.md) |
| Alíquotas e calculadora da Receita | skill `reforma-tributaria` |

## Duas contas que não se misturam

| Conta | O que muda | Base |
| --- | --- | --- |
| Jornada | A mesma pessoa trabalha menos horas pelo mesmo salário | EC 141/2026, arts. 2º e 6º |
| Imposto | CBS e IBS entram no lugar de PIS, Cofins, ICMS e ISS, por etapas | LC 214/2025 |

Mostre as duas separadas e só depois o total. O TCU avisa do mesmo risco: a mesma variação não pode entrar de novo em reajuste ou repactuação.

## Efeito da jornada

```
custo adicional = mão de obra mensal × (jornada antiga − jornada nova) ÷ jornada nova
```

Escreva nesta ordem, com uma divisão só, no fim. Arredondar o fator antes erra o centavo: com 1,0476 no lugar de 44 ÷ 42, o primeiro caso abaixo dá R$ 3.332,00.

Casos conferidos à mão, com R$ 70.000,00 de mão de obra e base de 44 horas:

| Jornada nova | Acréscimo | Custo adicional por mês |
| --- | --- | --- |
| 44 h | 0% | R$ 0,00 |
| 42 h | 4,7619% | R$ 3.333,33 |
| 40 h | 10% | R$ 7.000,00 |

A segunda etapa também se mede contra as 44 horas originais. Somar 4,7619% com o passo de 42 para 40 (5%) não dá 10%.

**Premissas, sempre visíveis na tela:** todas as horas perdidas são repostas, pelo mesmo custo por hora, sem ganho de produtividade. É uma estimativa simples, não uma previsão nem o valor de um aditivo.

**Quando a fórmula não serve:**

| Caso | Por quê |
| --- | --- |
| Já fazia 40 horas ou menos | A jornada não cai (EC 141, art. 4º) |
| Escala 6x1 em posto que não pode parar | A segunda folga pode exigir mais gente do que a conta de horas mostra. Avise que esse custo não está no resultado |
| 12x36 | A média é de 42 horas e a conta é por mês. Tem regra própria: veja `limites-jornada.md` |
| Reposição por hora extra | Custa pelo menos 50% a mais (CLT, art. 59, § 1º) |

## Público ou privado: pergunte primeiro

A data em que o custo começa depende disso. Usar 16/12/2026 para todo contrato está errado.

| | Contrato privado | Contrato público com mão de obra direta, em vigor em 16/10/2026 |
| --- | --- | --- |
| Jornada de 42 h | 16/12/2026 | Na data do aditivo ou no fim do prazo, o que vier primeiro (EC 141, art. 9º, § 2º) |
| Aditivo assinado até 16/12/2026 | Não se aplica | Segue as datas gerais (art. 9º, § 3º) |
| Segunda folga | 16/12/2026 | 16/12/2026, mesmo sem aditivo, segundo a imprensa sobre o voto vencedor |
| Jornada de 40 h | 16/12/2027 | 16/12/2027 |
| Direito a rever o preço | Depende do contrato e da negociação. O simulador não afirma que existe | Aditivo para manter o equilíbrio (art. 9º) |

**Fim do prazo do aditivo: 14/04/2027.** O texto da emenda dá 1 ano (16/10/2027), mas o item VII da liminar do STF reduziu para 180 dias da publicação. A conta exclui o dia da publicação. O acórdão do Plenário não foi lido e a imprensa descreve os 180 dias de duas formas. Por isso:

- a data é parâmetro com vigência e fonte, nunca constante;
- a tela mostra 14/04/2027 e diz que o texto original previa 16/10/2027;
- licitação em andamento em 16/10/2026 conta 180 dias da assinatura.

## Pedido por causa do imposto (só contrato público)

| Ponto | Regra | Base |
| --- | --- | --- |
| O que se compara | Carga efetiva, já com créditos, e não alíquota contra alíquota | LC 214, art. 374, § 1º |
| Custo subiu | A empresa pede, com cálculo que prove | Art. 376, IV |
| Quando pedir | Com o contrato em vigor e antes de prorrogar | Art. 376, II |
| Decisão | 90 dias, prorrogáveis uma vez por igual período. Para enquanto a empresa não responde uma exigência | Art. 376, § 1º |
| Custo caiu | O governo revisa por conta própria, para baixo, e ouve a empresa | Art. 375 |
| Matriz de risco | Não impede o pedido, mesmo que ponha o risco tributário na empresa | Art. 374, § 2º |
| Contrato privado | Este capítulo não se aplica | Art. 373, § 2º |
| Escolha da empresa | Trocar de regime ou sair do Simples não gera direito | Acórdão TCU 3.290/2026, voto, § 55 |

## Datas da linha do tempo

| Data | Evento | Situação |
| --- | --- | --- |
| 16/12/2026 | 42 horas e 2 folgas (regra geral) | Em vigor |
| 01/03/2027 | Começa a cobrança da CBS | Vale por decisão de ministro, sem referendo do Plenário |
| 14/04/2027 | Fim do prazo do aditivo público pela jornada | Pela liminar; o texto da emenda dizia 16/10/2027 |
| 16/12/2027 | 40 horas | Em vigor |
| 2029 a 2032 | IBS sobe enquanto ICMS e ISS diminuem | ADCT, art. 128 |
| 2033 | ICMS e ISS extintos | ADCT, art. 129 |

A tela mostra a situação junto da data. Data provisória sem aviso engana quem está planejando.

## Ainda sem confirmação

- Acórdão do Plenário do STF nas ADIs 8.041 e 8.042: redação final dos 180 dias e da segunda folga.
- Referendo do adiamento da CBS (ADIs 8.053 e 8.071): recomeça do zero no plenário físico, sem data.
- Tabelas do TCU refeitas com as alíquotas da Resolução do Senado 61/2026.

Quando confirmar um item, tire daqui, corrija a tabela e troque a data do topo.

## Antes de entregar uma mudança de cálculo

1. Os três casos da jornada passam, e existe um caso novo para a regra nova.
2. Há teste do dia anterior e do dia exato de cada mudança: 15 e 16/12/2026, 15 e 16/12/2027 e o fim do prazo do aditivo.
3. Contrato público e privado, com os mesmos valores, dão datas diferentes.
4. O resultado leva entradas, fórmula, norma, fonte e situação da norma.
