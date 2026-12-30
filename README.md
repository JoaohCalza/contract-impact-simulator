# Contract Impact Simulator

**Sua empresa fechou o preço antes da escala 5x2 e da reforma tributária. O contrato ainda fecha a conta?**

Simulador do impacto das duas mudanças em contratos de prestação de serviço, como limpeza, vigilância e portaria.

> Em construção. É uma simulação educativa e não substitui contador nem advogado.

## O problema

- A [EC 141/2026](https://www2.camara.leg.br/legin/fed/emecon/2026/emendaconstitucional-141-16-outubro-2026-800062-publicacaooriginal-181622-pl.html) reduziu a jornada de 44 para 42 horas semanais, e depois para 40, sem reduzir salário. A mesma hora de trabalho fica mais cara.
- A reforma tributária troca impostos aos poucos, até 2033, e pode aumentar ou diminuir o custo do contrato.

As duas mexem no mesmo preço, mas são contas diferentes. O simulador mostra cada uma separada, com a fórmula e a lei por trás.

## Etapas

- [x] Base do projeto
- [ ] Efeito da jornada
- [ ] Tela com o resultado e o "ver a conta"
- [ ] Efeito do imposto, com a [calculadora aberta da Receita Federal](https://github.com/ReceitaFederal/calculadora-rtc-regime-regular)
- [ ] Linha do tempo de 2026 a 2033

## Tecnologias

Laravel 13, React 19, TypeScript, Inertia 3, Tailwind 4 e PostgreSQL 18.

## Como rodar

Só é preciso ter o Docker.

```bash
cp .env.example .env
docker compose build
docker compose run --rm app composer install
docker compose run --rm app php artisan key:generate
docker compose run --rm app php artisan migrate
docker compose up -d
```

Abra http://localhost:8002. Na primeira vez, espere o serviço `vite` terminar de instalar os pacotes.

Se o seu usuário não for o UID 1000 (`id -u`), ajuste `HOST_UID` e `HOST_GID` no `.env` antes do build.

## Testes

```bash
docker compose exec app composer check
docker compose exec vite npm run check
```
