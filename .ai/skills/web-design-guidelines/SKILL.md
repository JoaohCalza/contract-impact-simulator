---
name: web-design-guidelines
description: "Revisa código de tela contra as Web Interface Guidelines da Vercel, com as exceções deste projeto (português, dinheiro, privacidade), e relata em arquivo:linha por prioridade. Use para revisar interface, acessibilidade, formulário, foco, teclado, responsividade ou experiência de uso, e sempre antes de entregar página ou componente React."
metadata:
  author: vercel
  version: "1.1.0"
  argument-hint: <arquivo-ou-padrão>
---

# Revisão de interface

Esta skill **confere** uma tela pronta. Para decidir como ela deve ser, use `design-system`.

## Processo

1. Escopo: os arquivos pedidos. Sem pedido, os arquivos de tela no diff atual. Sem diff, `resources/js/pages` e `resources/js/componentes`.
2. Leia [references/command.md](references/command.md) inteiro. Onde aparece `$ARGUMENTS`, use o escopo. Não busque regras na rede.
3. Leia os arquivos e também o `resources/css/app.css`. Se houver `DESIGN.md`, confira cor, fonte e espaço contra ele.
4. Aplique as regras com as exceções abaixo.
5. Se houver navegador, abra em 375, 768 e 1440 px e percorra com o teclado. Se não houver, diga no relato que só o código foi lido.

## Exceções deste projeto

| Regra original | Aqui | Motivo |
| --- | --- | --- |
| Title Case em título e botão | Só a primeira letra maiúscula | Português |
| Estado na URL e link direto para todo estado | Só para o que não é dado do contrato, como a conta aberta | URL vai para log e histórico; valor de contrato não pode ir |
| `type="number"` | `type="text"` com `inputmode="decimal"` em dinheiro | "70.000,00" não é aceito, e a rolagem muda o valor |
| Detectar idioma do navegador | `pt-BR` fixo | Só há um idioma |
| `10 MB` com espaço não separável | Também em "R$ 10,00", "42 h" e "art. 9º" | Não separar número da unidade |
| Avisar antes de sair com alteração | Não se aplica | Nada é salvo; o aviso só atrapalha |
| Segurança de hidratação | Não se aplica | SSR desligado no `vite.config.js` |
| Virtualizar listas longas | Não se aplica | Não há lista com mais de 50 itens |
| `priority` em imagem | `fetchpriority="high"` | `priority` é do Next.js |
| Voz ativa, segunda pessoa, erro com solução | Valem, com o texto da `design-system` | |

## Prioridade

| Nível | Critério |
| --- | --- |
| **Bloqueia** | Alguém não consegue usar (teclado, leitor de tela, contraste, celular) ou entende o número errado |
| **Corrigir** | Dificulta, confunde ou causa salto de layout |
| **Polir** | Acabamento |

Além das regras do arquivo, confira o que é próprio daqui: todo valor abre a conta; "não calculado" não aparece como zero; data provisória está marcada; aumento e queda não dependem só de cor; o aviso de simulação está perto do resultado.

## Relato

Agrupe por arquivo, do mais grave para o menos. Uma linha por problema, com a correção quando não for óbvia:

```text
## resources/js/pages/inicio.tsx

inicio.tsx:42 [bloqueia] campo "Mão de obra" sem <label>
inicio.tsx:58 [corrigir] type="number" em dinheiro → type="text" inputmode="decimal"
inicio.tsx:71 [polir] "..." → "…"

## resources/js/componentes/linha-do-tempo.tsx

✓ sem problemas

Visto no navegador: 375, 768 e 1440 px, teclado
```

Relate só o que está no código lido. Não corrija sem que a pessoa peça, a menos que a revisão seja parte da sua própria entrega.

## Origem das regras

Cópia fixa de [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md), ainda a versão mais recente em 29/12/2026.

SHA-256: `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`

Para atualizar: baixe o arquivo do commit novo, leia a diferença inteira, troque o commit e o hash aqui e em `ORIGEM.md`, e veja se as exceções ainda fazem sentido. Não edite `references/command.md` à mão.
