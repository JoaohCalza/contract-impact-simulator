<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

class InicioTest extends TestCase
{
    public function test_pagina_inicial_abre_o_componente_react(): void
    {
        $this->withoutVite();

        $this->get(route('inicio'))
            ->assertOk()
            ->assertInertia(fn (AssertableInertia $pagina) => $pagina->component('inicio'));
    }
}
