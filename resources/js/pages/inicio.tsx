import { Head } from '@inertiajs/react';

export default function Inicio() {
    return (
        <>
            <Head title="Início" />
            <main className="mx-auto max-w-2xl px-6 py-24">
                <h1 className="text-4xl font-semibold tracking-tight text-balance">
                    Contract Impact Simulator
                </h1>
                <p className="mt-4 text-lg text-pretty">
                    Sua empresa fechou o preço antes da escala 5x2 e da reforma
                    tributária. O contrato ainda fecha a conta?
                </p>
                <p className="mt-8 text-sm text-neutral-600">
                    Em construção. Simulação educativa, não substitui contador
                    nem advogado.
                </p>
            </main>
        </>
    );
}
