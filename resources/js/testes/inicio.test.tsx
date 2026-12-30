import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import Inicio from '@/pages/inicio';

vi.mock('@inertiajs/react', () => ({ Head: () => null }));

test('avisa que a simulação não substitui um profissional', () => {
    render(<Inicio />);

    expect(
        screen.getByRole('heading', { name: 'Contract Impact Simulator' }),
    ).toBeTruthy();
    expect(screen.getByText(/não substitui contador/)).toBeTruthy();
});
