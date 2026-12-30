---
name: interface-produto
description: "Direção visual, usabilidade e velocidade das telas deste simulador, para não parecer modelo pronto. Use antes de criar ou mudar qualquer página, componente React, gráfico, formulário ou imagem do README."
---

# Interface do simulador

Use junto com `frontend-design` (direção criativa) e revise com `web-design-guidelines`.

A tela tem dois públicos: quem quer entender o contrato e quem abre o repositório por curiosidade. Os dois decidem em segundos se vale continuar.

## Antes da primeira tela de verdade

Crie `DESIGN.md` com cores, tipografia, espaçamento e princípios. Para chegar nele, apresente **três direções diferentes**, com uma tela real de cada, e deixe a pessoa escolher.

Tire as ideias do assunto: o contrato com cláusulas numeradas, o carimbo, a planilha de custos, a semana de trabalho encolhendo de 44 para 40 horas.

## O que denuncia modelo pronto

- Quatro cartões de número e um gráfico que ninguém pediu
- Tudo em cartão arredondado com a mesma sombra
- Degradê roxo ou azul, vidro fosco, brilho
- Ícone em círculo colorido ao lado de cada título
- Etiqueta em maiúsculas acima de todo título
- Fonte e cores padrão do kit de componentes
- Texto que serviria para qualquer empresa

## O que a tela responde, em ordem

1. O contrato ainda fecha a conta?
2. Quanto muda por mês, separado em jornada e imposto?
3. Qual é o próximo prazo?
4. De onde saiu cada número?

A tela abre com um exemplo fictício já preenchido. Formulário vazio não conta história.

## Números e "ver a conta"

- `font-variant-numeric: tabular-nums` e sempre duas casas em dinheiro
- Todo valor abre a fórmula, a norma com artigo e o link da fonte
- Premissas ao lado do resultado, não escondidas no rodapé

## Formulário

- Poucos campos, com valor inicial razoável
- Colar "R$ 100.000,00" funciona
- O erro diz o que houve e como resolver, ao lado do campo

## Gráfico

Um só, o da linha do tempo de 2026 a 2033. Precisa ser legível no celular, com texto alternativo e sem depender só de cor. Não anime a ponto de atrasar a leitura.

## Texto

Português do Brasil, frase normal com só a primeira letra maiúscula. Isso vale sobre a regra de Title Case da `web-design-guidelines`. Explique o termo técnico na primeira vez que ele aparece.

## Velocidade

| Medida | Limite |
| --- | --- |
| LCP (conteúdo principal) | 2,5 s |
| INP (resposta ao toque) | 200 ms |
| CLS (salto de layout) | 0,1 |
| JavaScript inicial, comprimido | 150 KB |

Fontes hospedadas aqui, no máximo duas famílias. Imagem com tamanho definido.

## Acessibilidade

WCAG 2.2, nível AA: contraste de 4,5:1 no texto, foco visível, tudo por teclado, rótulo em todo campo, zoom de 200% sem quebrar, `prefers-reduced-motion` respeitado. O resultado que muda é anunciado com `aria-live`.

## Antes de entregar

1. Abra no navegador em 375, 768 e 1440 px e olhe a imagem.
2. Tire um enfeite.
3. Passe a `web-design-guidelines`.
