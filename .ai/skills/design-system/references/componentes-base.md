# Componentes de base

Ponto de partida para as peças que nascem com a primeira tela. As classes de cor usam os nomes do [modelo do DESIGN.md](modelo-design.md): ajuste aos tokens que existirem. A estrutura e a acessibilidade ficam: foram testadas no navegador com teclado, em 375 px.

## Botão

```tsx
import type { ComponentProps } from 'react';

const variantes = {
    principal: 'bg-texto text-fundo hover:bg-texto/90',
    discreto: 'text-texto underline underline-offset-4 hover:no-underline',
} as const;

type Props = Omit<ComponentProps<'button'>, 'className' | 'disabled'> & {
    variante?: keyof typeof variantes;
    ocupado?: boolean;
};

export function Botao({ variante = 'principal', type = 'button', ocupado = false, onClick, ...resto }: Props) {
    return (
        <button
            type={type}
            aria-disabled={ocupado || undefined}
            onClick={(evento) => (ocupado ? evento.preventDefault() : onClick?.(evento))}
            className={`min-h-11 rounded px-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-texto aria-disabled:opacity-60 ${variantes[variante]}`}
            {...resto}
        />
    );
}
```

`type="button"` é o padrão porque o do HTML é `submit`, e um botão de "ver a conta" dentro do formulário enviaria tudo.

Enquanto envia, use `ocupado={processing}`, não `disabled`: o navegador tira o foco de um botão desativado, e quem usa teclado volta ao topo da página. O formulário também confere, porque Enter no campo não passa pelo botão:

```tsx
if (processing) return;
post('/jornada', { preserveScroll: true, preserveState: true });
```

## Campo

```tsx
import { useId, type ComponentProps } from 'react';

type Props = Omit<ComponentProps<'input'>, 'className' | 'id'> & {
    rotulo: string;
    ajuda?: string;
    erro?: string;
    prefixo?: string;
};

export function Campo({ rotulo, ajuda, erro, prefixo, ...resto }: Props) {
    const id = useId();
    const idAjuda = ajuda ? `${id}-ajuda` : undefined;
    const idErro = erro ? `${id}-erro` : undefined;

    return (
        <div>
            <label htmlFor={id} className="font-medium">
                {rotulo}
            </label>
            {ajuda && (
                <p id={idAjuda} className="text-sm text-texto-suave">
                    {ajuda}
                </p>
            )}
            <div className="mt-1 flex items-center gap-2">
                {prefixo && <span aria-hidden="true">{prefixo}</span>}
                <input
                    id={id}
                    aria-invalid={erro ? true : undefined}
                    aria-describedby={[idErro, idAjuda].filter(Boolean).join(' ') || undefined}
                    className="min-h-11 w-full rounded border border-linha px-3 text-base focus-visible:outline-2 focus-visible:outline-texto"
                    {...resto}
                />
            </div>
            {erro && (
                <p id={idErro} className="mt-1 text-sm text-erro">
                    <span className="font-medium">Erro:</span> {erro}
                </p>
            )}
        </div>
    );
}

export function CampoDinheiro(props: Omit<Props, 'prefixo' | 'type' | 'inputMode'>) {
    return <Campo {...props} prefixo="R$" type="text" inputMode="decimal" autoComplete="off" />;
}
```

`text-base` (16px) evita o zoom automático do iPhone. O erro vem de `errors.maoDeObra`, do `useForm`.

## Escolha entre poucas opções

```tsx
import { useId } from 'react';

type Props<Valor extends string> = {
    legenda: string;
    nome: string;
    opcoes: readonly { valor: Valor; rotulo: string }[];
    valor: Valor;
    aoMudar: (valor: Valor) => void;
    erro?: string;
};

export function Escolha<Valor extends string>({ legenda, nome, opcoes, valor, aoMudar, erro }: Props<Valor>) {
    const idErro = useId();

    return (
        <fieldset aria-describedby={erro ? idErro : undefined}>
            <legend className="font-medium">{legenda}</legend>
            {opcoes.map((opcao) => (
                <label key={opcao.valor} className="flex min-h-11 items-center gap-2">
                    <input
                        type="radio"
                        name={nome}
                        value={opcao.valor}
                        checked={opcao.valor === valor}
                        onChange={() => aoMudar(opcao.valor)}
                        className="size-5 accent-texto"
                    />
                    {opcao.rotulo}
                </label>
            ))}
            {erro && (
                <p id={idErro} className="text-sm text-erro">
                    <span className="font-medium">Erro:</span> {erro}
                </p>
            )}
        </fieldset>
    );
}
```

Para público ou privado. As opções ficam à vista, sem abrir lista. `fieldset` e `legend` fazem o leitor de tela dizer a pergunta junto da opção.

## Valor em reais

```tsx
import { formatarReais, type Decimal } from '@/formatacao';

type Props = { valor: Decimal | null; comSinal?: boolean };

export function ValorEmReais({ valor, comSinal = false }: Props) {
    if (valor === null) {
        return <span>não calculado</span>;
    }

    const negativo = valor.startsWith('-');
    const semSinal = (negativo ? valor.slice(1) : valor) as Decimal;
    const zero = /^[0.]+$/.test(semSinal);
    const sinal = zero ? '' : negativo ? '− ' : comSinal ? '+ ' : '';

    return (
        <span className="whitespace-nowrap tabular-nums">
            {sinal}
            {formatarReais(semSinal)}
        </span>
    );
}
```

`null` é obrigatório no tipo: quem usa precisa pensar no caso "não calculado". O sinal é lido do texto, sem converter para número. `Decimal` e `formatarReais` estão nos exemplos da `padroes-codigo`; o `as` só repõe o tipo que o `slice` perde.

## Ver a conta

```tsx
import type { ReactNode } from 'react';

export function VerConta({ de, children }: { de: string; children: ReactNode }) {
    return (
        <details>
            <summary className="flex min-h-11 cursor-pointer items-center underline underline-offset-4">
                Ver a conta {de}
            </summary>
            {children}
        </details>
    );
}
```

Uso: `<VerConta de="da jornada">`. O nome completo diferencia um botão do outro no leitor de tela. O conteúdo segue [partes-da-tela.md](partes-da-tela.md).

## Aviso

```tsx
import type { ReactNode } from 'react';

const titulos = {
    simulacao: 'Simulação educativa',
    provisorio: 'Data provisória',
    falha: 'Não deu para calcular',
} as const;

export function Aviso({ tipo, children }: { tipo: keyof typeof titulos; children: ReactNode }) {
    return (
        <div role={tipo === 'falha' ? 'alert' : undefined} className="border border-linha p-4">
            <p className="font-medium">{titulos[tipo]}</p>
            <div>{children}</div>
        </div>
    );
}
```

O título diz o tipo em palavras; a cor só reforça.
