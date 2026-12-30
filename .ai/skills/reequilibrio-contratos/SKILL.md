---
name: reequilibrio-contratos
description: "Regras e fórmulas do simulador: efeito da escala 5x2 (EC 141/2026) no custo do contrato, reequilíbrio econômico-financeiro em contrato público, prazos e decisão do TCU sobre CBS. Use ao criar ou mudar cálculo, premissa, prazo, linha do tempo ou texto explicativo do simulador."
---

# Reequilíbrio de contratos

Pesquisa de 29/12/2026. A norma mudou várias vezes entre outubro e dezembro de 2026: confira de novo antes de programar.

Limites de jornada com artigo e fonte: [references/limites-jornada.md](references/limites-jornada.md)

## Duas contas que não se misturam

| Conta | O que muda | Base |
| --- | --- | --- |
| Jornada | A mesma pessoa trabalha menos horas pelo mesmo salário | EC 141/2026 |
| Imposto | CBS e IBS entram no lugar de PIS, Cofins, ICMS e ISS, por etapas | LC 214/2025 |

Mostre as duas separadas e só depois o total.

## Efeito da jornada

```
custo adicional = mão de obra mensal × (jornada antiga ÷ jornada nova − 1)
```

Casos conferidos à mão, com R$ 70.000,00 de mão de obra e base de 44 horas:

| Jornada nova | Acréscimo | Custo adicional por mês |
| --- | --- | --- |
| 42 h | 4,7619% | R$ 3.333,33 |
| 40 h | 10% | R$ 7.000,00 |

**Premissas, sempre visíveis na tela:** todas as horas perdidas são repostas, pelo mesmo custo por hora, sem ganho de produtividade. É um teto razoável, não uma previsão.

**Quando a fórmula não serve:**

- Quem já fazia 40 horas ou menos: a jornada não cai.
- 12x36: a média é de 42 horas por semana, então o efeito aparece só na etapa de 40 horas. Tem regra própria; não use a conta geral sem conferir.
- Reposição por hora extra: custa pelo menos 50% a mais (CLT, art. 59, § 1º).

## Contrato público

| Ponto | Regra | Base |
| --- | --- | --- |
| Reequilíbrio pela jornada | Aditivo em até 1 ano da publicação: **16/10/2027** | EC 141, art. 9º |
| Sem aditivo no prazo | A jornada nova vale do mesmo jeito | EC 141, art. 9º, § 2º |
| Reequilíbrio pelo imposto | A empresa pede e prova com cálculo | LC 214, arts. 374 e 376, IV |
| Quando pedir | Com o contrato em vigor e antes de prorrogar | LC 214, art. 376, II |
| Decisão do pedido | 90 dias, prorrogáveis uma vez por igual período | LC 214, art. 376, § 1º |
| Imposto caiu | O governo revisa o preço por conta própria, para baixo | LC 214, art. 375 |

**Contrato privado:** o capítulo da LC 214 não se aplica (art. 373, § 2º), e o art. 9º da EC 141 trata de contratos com o poder público. O simulador mostra o impacto, mas não diz que existe direito a reajuste.

## O que ainda precisa ser confirmado

- **Acórdão TCU 3.290/2026 (Plenário):** conhecido só por [artigo de escritório](https://www.mellopimentel.com.br/post/reforma-tribut%C3%A1ria-tcu-define-como-vai-fiscalizar-o-reequil%C3%ADbrio-dos-contratos-de-terceiriza%C3%A7%C3%A3o-em). Segundo ele, no lucro real o preço tende a cair (de 3,53% a 3,85%) e no presumido varia de +2,43% a −1,28%. **Não use esses números em cálculo antes de ler o acórdão.**
- **Simples Nacional:** segundo o mesmo artigo, quem segue no regime em regra não tem reequilíbrio pela CBS.
- **Adiamento para 01/03/2027:** decisão do ministro Toffoli de 21/12/2026. Não foi encontrada confirmação do Plenário do STF.
- **EC 141, art. 9º:** lido em resumo com trechos. Leia o texto inteiro antes de escrever a explicação da tela.

## Datas da linha do tempo

| Data | Evento |
| --- | --- |
| 16/12/2026 | Limite de 42 horas semanais e 2 folgas |
| 01/03/2027 | Início da cobrança da CBS, se o adiamento for mantido |
| 16/10/2027 | Fim do prazo do aditivo pela jornada |
| 16/12/2027 | Limite de 40 horas semanais |
| 2029 a 2032 | IBS sobe enquanto ICMS e ISS diminuem |
| 2033 | ICMS e ISS extintos |

## Fontes

- [EC 141/2026](https://www2.camara.leg.br/legin/fed/emecon/2026/emendaconstitucional-141-16-outubro-2026-800062-publicacaooriginal-181622-pl.html)
- LC 214/2025, arts. 373 a 377: texto na skill `legislacao-reforma-tributaria`
- [Conjur, 20/12/2026](https://conjur.com.br/2026-dez-20/o-fim-da-escala-6x1-e-o-reequilibrio-nos-contratos-publicos/): documentos e pontos em aberto (opinião)
- [Migalhas](https://www.migalhas.com.br/depeso/471143/stf-adia-para-marco-de-2027-nova-etapa-de-cobranca-do-ibs-e-da-cbs): adiamento da CBS
