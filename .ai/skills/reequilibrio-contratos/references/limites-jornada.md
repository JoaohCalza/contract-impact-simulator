# Limites de jornada

Conferido em 29/12/2026.

São os valores iniciais da tabela de parâmetros. **O código lê a tabela, não este arquivo.** Norma coletiva pode mudar vários deles.

"Portaria" abaixo é a MTE 2.041/2026, já com as mudanças da 2.184/2026. "Decreto" é o 13.173/2026.

## Limites por período

| Período | Semana | Dia | Folgas | Divisor do salário-hora |
| --- | --- | --- | --- | --- |
| Até 15/12/2026 | 44 h | 8 h | 1 | 220 |
| 16/12/2026 a 15/12/2027 | 42 h | 8 h, ou 8h24 no caso abaixo | 2 | 210 |
| Desde 16/12/2027 | 40 h | 8 h | 2 | 200 |

Base: EC 141, art. 6º; Portaria, art. 16; Decreto, art. 5º (divisores 210 e 200). Vale o divisor mais favorável ao empregado se a norma coletiva ou o contrato tiver um menor.

**Contrato público em vigor em 16/10/2026 segue outra data** para a redução das horas. Veja "Público ou privado" no [SKILL.md](../SKILL.md).

O divisor confirma a fórmula do simulador: 220 ÷ 210 = 1,047619 e 220 ÷ 200 = 1,10, os mesmos 4,7619% e 10%.

## Regras que mudam o resultado

- **8h24 sem hora extra:** até 15/12/2027, para fazer 42 horas em 5 dias, quando não havia acordo ou convenção até 15/12/2026 (liminar do STF, item I).
- **Média:** a semana e o mês são medidos no mês-calendário, inclusive em escala especial (Portaria, art. 3º).
- **Folgas:** 24 horas cada uma, uma delas de preferência no domingo, consecutivas ou não (Portaria, art. 4º).
- **Folga compensada no mês:** só com norma coletiva. O mínimo no mês é dias × 2 ÷ 7, arredondado para cima (Portaria, art. 4º, § 4º): 8 em fevereiro de 28 dias, 9 nos meses de 29 a 31. O STF afastou as travas de prazo (item IV), então confirme antes de bloquear uma escala.
- **Turno ininterrupto de revezamento:** 6 horas por dia, salvo negociação (Decreto, art. 2º; Portaria, art. 7º).
- **Quem já fazia 40 horas ou menos:** a jornada não cai, mas as 2 folgas valem (EC 141, art. 4º).
- **Diploma superior e salário a partir de 2,5 vezes o teto do INSS:** sem regra de duração, salvo se a empresa controlar o ponto ou houver norma coletiva. As 2 folgas continuam (EC 141, art. 8º; Portaria, art. 9º).
- **Domingo:** no comércio, folga ao menos uma vez a cada 3 semanas; nas demais atividades, preferencialmente a cada 4. Escala quinzenal para mulheres (Portaria, art. 5º).
- **Pagamento da segunda folga:** o conjunto das 2 folgas vale um dia de trabalho para quem ganha por mês, então a folga nova não soma salário (Portaria, art. 11, I e § 1º).

## 12x36

Quando a média do mês passa do limite semanal, a empresa compensa ou paga hora extra (Decreto, art. 3º; Portaria, art. 8º). Conta nossa, com o limite do mês igual a horas semanais × dias ÷ 7:

| Mês | Plantões | Horas | Limite com 42 h | Limite com 40 h |
| --- | --- | --- | --- | --- |
| 30 dias | 15 | 180 | 180,00: cabe | 171,43: passa 8,57 h |
| 31 dias | 15 | 180 | 186,00: cabe | 177,14: passa 2,86 h |
| 31 dias | 16 | 192 | 186,00: passa 6,00 h | 177,14: passa 14,86 h |

Já na etapa de 42 horas há mês que passa. Não diga que a 12x36 só é afetada em 2027. A conta ignora intervalo e feriado, que dependem da norma coletiva.

## Fontes

- [EC 141/2026 e decisão do STF](ec-141-2026.md)
- [Decreto 13.173/2026](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/d13173.htm), lido no Planalto
- [Portaria MTE 2.041/2026](https://atlaspublico.com.br/regulacao/dou/portaria-mte-n-2-041-de-19-de-novembro-de-2026-938197), lida inteira em reprodução do DOU; [resumo oficial](https://www.gov.br/trabalho-e-emprego/pt-br/noticias-e-conteudo/2026/novembro/governo-federal-publica-portaria-com-regras-complementares-para-aplicacao-da-escala-5x2)
- [Portaria MTE 2.184/2026](https://www.legisweb.com.br/legislacao/?id=505975), lida em reprodução. Altera a 2.041 (comissão sai dos arts. 10 e 11) e a 2.141, que trata de regimes especiais e **não foi lida**
