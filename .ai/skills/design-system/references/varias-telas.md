# Mais de uma tela

Leia antes de criar a segunda tela. Com uma só, não há menu.

## Quando criar uma tela

Uma tela nova tem **uma pergunta própria**, que cabe no título: "Quanto a nova jornada custa", "O que muda em cada ano". Se responde à mesma pergunta com mais detalhe, é parte da tela atual, como o "ver a conta".

Antes de construir, escreva em uma linha cada: a pergunta, de onde a pessoa vem, para onde vai depois.

## Estrutura

- Menu com o nome da pergunta ou do assunto, não "Dashboard" nem "Módulos". Até cinco itens, todos visíveis no celular. Sem menu escondido enquanto couber.
- O lugar atual tem `aria-current="page"` e outro sinal além da cor.
- Um `h1` por tela, igual ao assunto do menu e do `<title>`.
- Mesmo cabeçalho, mesma largura, mesmo lugar para a resposta. O que muda entre telas é o conteúdo.
- O aviso de simulação aparece em toda tela que mostra valor.
- Tela de erro 404 e 500 em português, com volta ao início. A padrão do Laravel é em inglês.

## Dado que atravessa telas

| Caso | Faça |
| --- | --- |
| A pessoa volta à tela | Aceite que ela recomeça do exemplo, ou guarde na memória do layout |
| Duas telas usam os mesmos valores | Memória do layout. Some ao recarregar, e isso é esperado |
| Compartilhar uma simulação por link | Pergunte antes: põe o valor do contrato na URL ou no banco |

O mesmo valor nunca aparece diferente em duas telas. Ele sai da mesma Action, não de duas contas.

## Layout

```tsx
import { Link, usePage } from '@inertiajs/react';
import { useEffect, useRef, type ReactNode } from 'react';

const telas = [
    { endereco: '/', nome: 'Início' },
    { endereco: '/jornada', nome: 'Jornada' },
] as const;

export function Moldura({ children }: { children: ReactNode }) {
    const { component, url } = usePage();
    const conteudo = useRef<HTMLElement>(null);
    const telaAnterior = useRef(component);

    // Trocar de tela sem recarregar não avisa o leitor de tela: leve o foco ao conteúdo novo.
    useEffect(() => {
        if (telaAnterior.current !== component) {
            telaAnterior.current = component;
            conteudo.current?.focus();
        }
    }, [component]);

    return (
        <>
            <a href="#conteudo" className="sr-only focus:not-sr-only focus:block focus:p-3">
                Pular para o conteúdo
            </a>
            <nav aria-label="Principal" className="flex gap-4 px-6">
                {telas.map(({ endereco, nome }) => (
                    <Link
                        key={endereco}
                        href={endereco}
                        aria-current={url.split('?')[0] === endereco ? 'page' : undefined}
                        className="flex min-h-11 items-center aria-[current=page]:font-medium aria-[current=page]:underline"
                    >
                        {nome}
                    </Link>
                ))}
            </nav>
            <main id="conteudo" ref={conteudo} tabIndex={-1} className="mx-auto max-w-2xl px-6 py-8 outline-none">
                {children}
            </main>
        </>
    );
}
```

Ligue em `resources/js/app.tsx`:

```tsx
createInertiaApp({
    layout: () => Moldura,
    // …
});
```

**Não use `<Moldura>` dentro da página.** O React recria o layout a cada navegação, e o foco cai no topo do documento. Foi testado dos dois jeitos: só o `layout` do `createInertiaApp` manteve o foco.

O `useEffect` compara a tela, não a URL nem as props: enviar o formulário não tira o foco de onde a pessoa está.

## Velocidade

Cada página já vira um arquivo separado no build. Confira com `npm run build` se a tela nova não aumentou o arquivo `app`, que todas carregam. Em 29/12/2026 ele tinha 112 KB comprimidos, do limite de 150.
