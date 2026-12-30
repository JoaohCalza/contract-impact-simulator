# Modelo do DESIGN.md

Copie a estrutura para `DESIGN.md` na raiz **depois** que a pessoa escolher uma das três direções. Os valores aqui são só o formato: não os use como paleta.

## Estrutura do arquivo

```markdown
# Design

## Ideia
Uma frase que ajuda a decidir casos novos.

## Princípios
Três, no máximo. Cada um proíbe alguma coisa.

## Cor
| Token | Valor | Função | Contraste conferido |
| --- | --- | --- | --- |
| --color-fundo | oklch(...) | Página | |
| --color-texto | oklch(...) | Texto principal | x:1 sobre fundo |
| --color-texto-suave | oklch(...) | Apoio | x:1 sobre fundo |
| --color-linha | oklch(...) | Divisão, borda de campo | x:1 sobre fundo |
| --color-jornada | oklch(...) | Parte da jornada, em toda a tela | x:1 sobre fundo |
| --color-imposto | oklch(...) | Parte do imposto, em toda a tela | x:1 sobre fundo |
| --color-erro | oklch(...) | Mensagem de erro | x:1 sobre fundo |

## Tipografia
Família, pesos usados, arquivo. Escala com tamanho, altura de linha e uso.

## Espaço e forma
Escala de espaço. Raio, borda e sombra, com a regra de quando usar cada um.

## Movimento
O que se move, por quê, duração e versão reduzida.

## Não fazemos
Lista curta, com motivo.
```

## Regras dos tokens

- Ficam no `@theme` do `resources/css/app.css`, com nome pela função (`jornada`), não pela aparência (`azul`).
- Jornada e imposto têm cada um a sua cor, igual no resultado, na conta e na linha do tempo. Elas também se distinguem em tons de cinza.
- Até cinco tamanhos de texto. Se precisar do sexto, a hierarquia está confusa.
- Tema escuro só se for decidido no `DESIGN.md`. Pela metade é pior que nenhum.
- Mudou um token, atualize `DESIGN.md` e `app.css` no mesmo commit.
