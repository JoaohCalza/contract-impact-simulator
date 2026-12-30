# Partes da tela

O que cada parte precisa fazer. A aparência vem do `DESIGN.md`; o código das peças, de [componentes-base.md](componentes-base.md).

**Contém:** resposta principal; ver a conta; formulário; linha do tempo; estados; imagem do README.

## Resposta principal

- Uma frase que responde sem precisar do resto: "O contrato custa R$ 3.333,33 a mais por mês desde 16/12/2026."
- Abaixo, jornada e imposto separados, depois o total. As parcelas somam exatamente o total mostrado.
- Se só uma parte foi calculada, a frase diz isso, e não existe total.
- "Fecha a conta" depende da margem. Se a pessoa não informou a margem, mostre o custo novo e não responda sim ou não.

## Ver a conta

Abre no lugar, com `<details>` ou botão com `aria-expanded`. Sem janela por cima: a pessoa compara a conta com o número.

Ordem do conteúdo:

1. A conta com os números da pessoa: `70.000,00 × (44 − 42) ÷ 42 = 3.333,33`
2. O que cada número é e se veio dela ou da lei
3. As premissas que mudam esse valor
4. Norma, artigo, link da fonte e data da conferência
5. Situação, se depender de decisão provisória

O texto do botão diz o que abre: "Ver a conta da jornada". Dois botões iguais "Ver a conta" confundem quem usa leitor de tela.

## Formulário

- Poucos campos, com valor inicial razoável. Peça só o que muda o resultado.
- **Tipo de contrato (público ou privado) vem primeiro**: muda datas, alíquota e texto. Em contrato público, pergunte também quem compra, porque estatal não tem o redutor.
- Dinheiro: `type="text"` com `inputmode="decimal"`. `type="number"` muda de valor com a rolagem e não aceita "70.000,00".
- "R$" fica fora do campo e também no rótulo ("Mão de obra por mês, em reais"). Colar "R$ 100.000,00" funciona.
- Não formate enquanto a pessoa digita: o cursor pula. Formate ao sair do campo.
- O envio é `POST`. Valor de contrato não vai para a URL.
- Erro ao lado do campo, ligado por `aria-describedby`, com `aria-invalid`. Ao enviar com erro, o foco vai para o primeiro campo com problema, e o que foi digitado continua lá.
- O botão fica ativo. Desativado, ele não explica o que falta. Enquanto envia, use `ocupado`, que mantém o foco.
- Campo de data nativo segue o idioma do **navegador** da pessoa. Repita a data em português no resultado.
- Resultado antigo com campo alterado fica marcado como desatualizado, ou some.

## Linha do tempo de 2026 a 2033

É o gráfico principal. Outro só entra com uma pergunta que uma frase ou tabela não responde. Este responde duas: quanto custa em cada período e o que muda em cada data.

| Decisão | Regra |
| --- | --- |
| Forma | Degraus. O custo muda em datas certas; linha inclinada sugere aumento gradual que não existe |
| Eixo do valor | Começa no zero se for área ou barra. Se for linha de diferença, diga "diferença em relação a hoje" |
| Séries | Jornada e imposto, com as cores dos tokens e rótulo junto da linha, sem legenda separada |
| Ano sem alíquota | Trecho marcado "ainda não definido". Não desenhe projeção |
| Data provisória | Marca diferente, com a palavra "provisório" |
| Celular | Vira lista vertical por data. Não encolha o gráfico até ficar ilegível |
| Alternativa | Tabela com os mesmos dados, que se abre, e uma frase com a conclusão |
| Movimento | Nenhum na entrada. Interação responde ao toque e ao teclado, não só ao mouse |

## Estados

| Estado | O que aparece |
| --- | --- |
| Primeira visita | Exemplo preenchido, com o aviso "Exemplo fictício" |
| Calculando | O botão diz "Calculando…". O resultado anterior fica no lugar, sem salto |
| Sem mudança | "A jornada deste contrato não muda", com o motivo |
| Custo menor | A mesma clareza do aumento. Em contrato público, avise que o preço pode ser revisto para baixo |
| Imposto não calculado | A jornada continua visível, o total some, a mensagem diz o que fazer |
| Ano sem regra | "Ainda não definido", com o que falta |
| Valor muito grande | Nove dígitos sem quebrar a frase nem a tabela |

## Imagem do README

- A tela real, com o exemplo fictício, em 1440 px de largura e texto legível a 50%.
- GIF de até 10 segundos: mudar um campo, ver o resultado, abrir a conta. Texto alternativo que diz o que acontece.
- Sem moldura de navegador, sombra nem inclinação.
