---
name: design-system
description: "Tudo de design deste simulador: direção visual, o que a tela responde e em que ordem, texto, números, formulário, linha do tempo, acessibilidade, velocidade, DESIGN.md, tokens do Tailwind 4 e componentes React reutilizáveis. Use antes de criar, mudar ou revisar qualquer página, componente, cor, fonte, espaço, gráfico, formulário, mensagem de erro ou imagem do README, mesmo em ajuste pequeno de estilo, e ao encontrar cor ou tamanho solto em className."
---

# Design system

A tela tem dois públicos: quem precisa entender o próprio contrato e quem abre o repositório por curiosidade. Os dois decidem em segundos se vale continuar. O que convence os dois é a mesma coisa: **uma resposta clara, com a conta à vista**.

| Vou… | Leia |
| --- | --- |
| Escolher a direção visual | `frontend-design` e [references/direcoes.md](references/direcoes.md) |
| Criar a segunda tela, menu ou layout | [references/varias-telas.md](references/varias-telas.md) |
| Registrar a direção no `DESIGN.md` | [references/modelo-design.md](references/modelo-design.md) |
| Fazer o resultado, o "ver a conta", o formulário ou a linha do tempo | [references/partes-da-tela.md](references/partes-da-tela.md) |
| Criar botão, campo, valor em reais ou aviso | [references/componentes-base.md](references/componentes-base.md) |

Classes: `tailwindcss-development`. Revisão do código da tela: `web-design-guidelines`. Teste do fluxo: `qa`.

## O que a tela responde, em ordem

1. O contrato ainda fecha a conta?
2. Quanto muda por mês, separado em jornada e imposto?
3. Qual é o próximo prazo, e ele é certo ou provisório?
4. De onde saiu cada número?

A ordem da resposta é a ordem visual. Se um elemento não ajuda em nenhuma das quatro, ele sai. Com mais de uma tela, cada uma assume a sua pergunta.

A tela abre com um exemplo fictício já preenchido e identificado como exemplo. Formulário vazio não conta história.

## Direção visual

Sem `DESIGN.md`, não comece a tela definitiva. Apresente **três direções realmente diferentes**, cada uma com a mesma tela de resultado construída, e deixe a pessoa escolher. Mudar só a cor não é outra direção: mude a ideia, a tipografia e a composição.

Tire as ideias do assunto: planilha de custos, folha de ponto, quadro de escala, a semana encolhendo de 44 para 40 horas, a cláusula que muda de valor. O melhor lugar para ousar é a **resposta principal**. O resto fica quieto.

**O que denuncia modelo pronto:**

- Quatro cartões de número e um gráfico que ninguém pediu
- Tudo em cartão arredondado com a mesma sombra
- Degradê, vidro fosco, brilho
- Ícone em círculo colorido ao lado de cada título
- Etiqueta em maiúsculas acima de todo título; "01, 02, 03" onde não há sequência
- Fundo creme, serifa e terracota; ou quase preto com um neon. São os dois visuais mais comuns de página gerada
- Imitar jornal ou papel velho porque o assunto é contrato
- Texto que serviria para qualquer empresa

Teste: troque o nome do projeto por "Acme". Se a tela continua fazendo sentido, ela ainda não é deste projeto.

## Da decisão ao código

1. **`DESIGN.md`**, na raiz: a decisão e o motivo.
2. **Tokens**, no `@theme` de `resources/css/app.css`: a decisão em valores.
3. **Componentes**, em `resources/js/componentes`: a decisão em uso.

A mudança começa em cima e desce. Se o `DESIGN.md` existe, ele manda na aparência. Se não existe, a direção ainda não foi escolhida: não invente uma paleta para seguir em frente.

## Tokens

```css
@theme {
    --color-*: initial; /* apaga a paleta padrão: bg-blue-500 deixa de existir */
    --color-fundo: oklch(…);
    --color-texto: oklch(…);
    --color-jornada: oklch(…);
}
```

- **Nome pela função**, não pela aparência: `text-texto-suave`, não `text-neutral-600`. Trocar a cor não troca o nome.
- Apagar a paleta padrão faz a cor fora do sistema não gerar CSS. Ela some da tela em vez de passar despercebida. Ao fazer isso, troque no mesmo commit as classes antigas, como o `text-neutral-600` de `inicio.tsx`.
- Todo par de texto e fundo tem o contraste medido e anotado no `DESIGN.md`:

  ```bash
  python3 .ai/skills/design-system/scripts/contraste.py "oklch(0.45 0.12 250)" "#ffffff"
  ```

- Espaço usa a escala do Tailwind (`p-4`, `gap-6`). Valor entre colchetes, como `p-[13px]`, só com motivo em comentário.

## Componentes

| Situação | Faça |
| --- | --- |
| Apareceu uma vez | Deixe na página |
| Aparece duas vezes com o mesmo **sentido** | Extraia |
| Parece igual, mas significa outra coisa | Mantenha separado |
| Carrega regra que não pode ser esquecida (rótulo, erro, formato de dinheiro) | Extraia já na primeira vez |

Por esse último critério, nascem com a primeira tela: `Botao`, `Campo`, `CampoDinheiro`, `Escolha`, `ValorEmReais`, `VerConta` e `Aviso`. Os outros esperam.

Antes de criar, procure em `resources/js/componentes`. Biblioteca de componentes pronta precisa de aprovação: pesa na página e traz outra aparência.

**Contrato de cada um:**

- **Elemento nativo por baixo.** `<button>`, `<input>`, `<details>` já têm teclado e leitor de tela.
- Aceita as props do elemento com `ComponentProps<'button'>`. No React 19, `ref` é prop comum: não use `forwardRef`.
- **Variante é lista fechada**, com nome pelo papel: `variante="principal"`, não `cor="azul"`.
- Dois booleanos que não podem ser verdade juntos são uma variante.
- Não aceita `className` para mudar cor ou espaço interno. Quem usa decide a posição por fora.
- Não busca dado nem faz conta. Dinheiro chega como texto.
- Nome de classe inteiro no código. `bg-${cor}` não funciona: o Tailwind lê o arquivo como texto.

**Estados:** uma peça só está pronta com todos os que se aplicam: normal, mouse em cima, **foco visível**, pressionado, desativado, carregando, erro, texto longo e valor de nove dígitos. "Não calculado" é um estado do `ValorEmReais`, nunca zero.

## Números

- `font-variant-numeric: tabular-nums`, duas casas em dinheiro, sinal escrito: "+ R$ 3.333,33".
- Mostre a diferença **e** o total. "+ R$ 3.333,33 por mês" sem o valor do contrato não diz se é muito.
- Aumento e queda se distinguem por sinal e palavra, não só por cor. Vermelho não é "aumento" por definição: para quem contrata, a queda é boa; para quem presta, pode não ser.
- "Não calculado" nunca aparece como R$ 0,00.
- Todo valor abre a fórmula, a norma com artigo e a fonte.
- As premissas ficam ao lado do resultado, não no rodapé.
- Data que depende de decisão provisória mostra isso junto da data, não em nota.

## Texto

Português do Brasil, só a primeira letra maiúscula. Explique o termo técnico na primeira vez.

| Em vez de | Escreva |
| --- | --- |
| Impacto financeiro mensal | O contrato custa R$ 3.333,33 a mais por mês |
| Calcular | Ver se o contrato fecha a conta |
| Valor inválido | Digite só o valor, como 70.000,00 |
| Erro inesperado | Não conseguimos calcular o imposto agora. O efeito da jornada está abaixo |
| Você tem direito a reajuste | O contrato público prevê pedido de reequilíbrio. Confirme com um advogado |

O aviso de simulação educativa fica perto do resultado, em tamanho legível.

## Acessibilidade: WCAG 2.2, nível AA

- Contraste de 4,5:1 no texto e 3:1 em texto grande, borda de campo, foco e linha de gráfico. Confira com o `contraste.py`, não estime.
- Tudo por teclado, foco visível e nunca escondido atrás de cabeçalho fixo (2.4.11).
- Alvo de toque com pelo menos 24 × 24 px (2.5.8). Aqui, 44 px nos controles principais.
- Rótulo visível em todo campo. Placeholder não é rótulo.
- Zoom de 200% e largura de 320 px sem rolagem horizontal, fora de tabela.
- Resultado que muda é anunciado com `role="status"`, em uma frase, não a tabela inteira.
- `prefers-reduced-motion` respeitado. Cor nunca é a única pista.

## Velocidade

| Medida | Limite (75% das visitas) |
| --- | --- |
| LCP (conteúdo principal) | 2,5 s |
| INP (resposta ao toque) | 200 ms |
| CLS (salto de layout) | 0,1 |
| JavaScript inicial, comprimido | 150 KB, meta do projeto |

Fontes hospedadas aqui, em WOFF2, no máximo duas famílias, com `font-display: swap`. O `app.css` cita `Instrument Sans`, mas nenhum arquivo de fonte é carregado: decida a fonte no `DESIGN.md` antes da primeira tela.

A linha do tempo cabe em SVG próprio. Biblioteca de gráfico sozinha pode gastar o limite de JavaScript.

## Antes de entregar

1. Procure cor e tamanho fora do sistema:

   ```bash
   grep -rnE "\[(#|[0-9.]+(px|rem))|(text|bg|border)-(neutral|gray|slate|zinc|red|green|blue|amber)-[0-9]+|style=\{" resources/js
   ```

2. Token novo está no `DESIGN.md`, com função e contraste. Token ou variante sem uso sai.
3. Componente novo tem teste do que a pessoa percebe: nome acessível, erro anunciado, texto mostrado.
4. Abra no navegador em 375, 768 e 1440 px e **olhe a imagem**. Ler o código não conta como ver.
5. Confira os estados: exemplo, resultado normal, sem mudança, queda de custo, valor de nove dígitos, erro de campo, imposto não calculado.
6. Tire um enfeite.
7. Passe a `web-design-guidelines` no código e a `qa` no fluxo.

Se não houver navegador disponível, diga que a tela não foi vista. Não descreva como ficou.
