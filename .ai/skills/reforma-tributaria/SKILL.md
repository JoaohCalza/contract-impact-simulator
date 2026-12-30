---
name: reforma-tributaria
description: "CBS, IBS e Imposto Seletivo neste simulador: alíquotas por vigência, início em 01/03/2027, redutor de compras públicas, transição até 2033, split payment e integração com a calculadora oficial da Receita Federal. Use ao calcular ou simular tributo sobre consumo, integrar a calculadora, criar parâmetro de alíquota, testar um valor de imposto ou explicar a reforma na tela."
---

# Reforma tributária do consumo

Conferido em 29/12/2026.

| Precisa de | Leia |
| --- | --- |
| Rodar, chamar ou testar a calculadora da Receita | [references/calculadora.md](references/calculadora.md) |
| Texto de um artigo da lei | skill `legislacao-reforma-tributaria` |
| Efeito no preço de contrato público | skill `reequilibrio-contratos`, arquivo `tcu-acordao-3290.md` |

## Regra principal

**Não reescreva o cálculo do imposto.** A calculadora da Receita calcula; o projeto guarda o resultado, a versão e as alíquotas informadas. Se ela não responder, a tela mostra que o imposto não foi calculado. Nunca zero, nunca estimativa silenciosa.

A exceção é o efeito no **preço** do contrato público, que segue a fórmula do TCU. Isso não é cálculo de tributo devido.

## Início em 01/03/2027, ainda provisório

Em 21/12/2026 o ministro Toffoli (STF, ADIs 8.053 e 8.071) homologou acordo que adia a cobrança da CBS, das novas alíquotas do IBS e do Imposto Seletivo ([AGU](https://www.gov.br/agu/pt-br/comunicacao/noticias/ministro-toffoli-homologa-acordo-e-adia-inicio-da-reforma-tributaria-1)). Até 28/02/2027 segue o regime de 31/12/2026, com PIS e Cofins.

O referendo parou por destaque do ministro Dino. Os votos já dados não contam, o julgamento recomeça no plenário físico e não há data. A decisão vale enquanto isso ([Rota da Jurisprudência](https://rotadajurisprudencia.com.br/2026/12/dino-leva-ao-plenario-presencial-acordo-que-adia-cbs-ibs-e-imposto-seletivo-para-marco-decisao-de-toffoli-segue-valida/)).

**A data de início é parâmetro com vigência.** Confira a situação antes de calcular e antes de publicar uma tela.

## Alíquotas por período

| Fato gerador | CBS | IBS | Base |
| --- | --- | --- | --- |
| 2026 (teste) | 0,9% | 0,1% estadual | LC 214, arts. 343 e 346 |
| 01/01 a 28/02/2027 | Regime de 31/12/2026 | Regime de 31/12/2026 | Acordo homologado no STF |
| 2027, desde 01/03 | **10,4%** | 0,05% estadual + 0,05% municipal | Resolução do Senado 61/2026; LC 214, arts. 344 e 347 |
| 2028 | A fixar, menos 0,1 ponto | 0,05% + 0,05% | LC 214, arts. 344 e 347 |
| 2029 a 2032 | A fixar | Sobe enquanto ICMS e ISS diminuem | ADCT, art. 128 |
| 2033 | A fixar | Integral; ICMS e ISS extintos | ADCT, art. 129 |

O Senado fixou a referência de 2027 em **10,5%**, e o art. 347 reduz 0,1 ponto. Combustíveis têm regra própria. Material anterior a 11/12/2026 traz estimativas (8,8%, 11,2%, 11,3%) que não valem.

"A fixar" é estado do sistema: sem alíquota, o ano aparece como "ainda não definido", sem número projetado.

Até 2032 a nota de serviço convive com ISS e CBS/IBS. O ISS não entra na base do IBS e da CBS (LC 214, art. 12, § 2º, V). Se IBS e CBS entram na base do ISS, cada município orienta: a dúvida continua aberta.

## Venda para o governo: alíquota menor

| Ponto | Regra | Base |
| --- | --- | --- |
| Redutor em 2027 | **39,7%** sobre a alíquota da CBS | Resolução do Senado 61/2026, art. 2º |
| Quem compra | Pessoa jurídica de direito público interno: União, estados, municípios, autarquias, fundações públicas | LC 214, art. 472, na redação da LC 227/2026 |
| Fora | Estatais e Sistema S | Acórdão TCU 3.290/2026, voto, item 24 |
| Fora | Compra presencial com dispensa de licitação, alíquota nacional uniforme, fornecedor do Simples ou MEI | Art. 472, parágrafo único |

O comprador é uma entrada do simulador: a mesma limpeza paga alíquota diferente para uma autarquia e para um condomínio. Sem essa pergunta, o resultado do contrato público sai errado.

## Mão de obra não gera crédito

Salário e encargo não são compra tributada, então quase não há crédito para abater em limpeza, vigilância e portaria. Comparar só alíquotas (3,65% contra 10,4%) engana nos dois sentidos: uma é por dentro e outra por fora, e o crédito dos materiais muda o final. O que vale é a carga efetiva.

## Split payment

Previsto nos arts. 31 a 33 da LC 214, com o art. 33 já na redação da LC 227/2026. Em 22/12/2026 não havia data de obrigatoriedade publicada. Modele o recebimento com valor bruto, tributo retido e líquido, sem prometer prazo.

## Ao responder ou mostrar na tela

1. Diga a data do fato gerador; a resposta muda com ela.
2. Cite norma e artigo, lidos no texto e não na memória.
3. Separe lei, regulamento, decisão provisória e notícia.
4. Simulação sai com premissas, versão da calculadora e a palavra "simulação".
