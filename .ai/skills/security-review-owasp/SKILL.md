---
name: security-review-owasp
description: "Revisão de segurança deste projeto (Laravel 13, Inertia 3, React 19, PostgreSQL, Docker) com base no OWASP Top 10:2025 e relato só do que foi confirmado. Use para procurar vulnerabilidade, revisar um diff, rota, formulário, integração, Dockerfile, dependência ou workflow do GitHub, e antes de publicar. Cobre injeção, XSS, CSRF, SSRF, vazamento em log, configuração, cadeia de suprimentos e erro mal tratado."
allowed-tools: Read Grep Glob Bash
license: LICENSE
---

<!--
Material de referência baseado na OWASP Cheat Sheet Series (CC BY-SA 4.0)
https://cheatsheetseries.owasp.org/
-->

# Revisão de segurança

O objetivo é achar o que um atacante consegue usar, não listar boas práticas. Um relatório com dez suspeitas fracas faz a pessoa ignorar a única que importa.

| Leia | Quando |
| --- | --- |
| [references/projeto.md](references/projeto.md) | Sempre: o que proteger, por onde se entra, decisões já aceitas e lista para publicar |
| [languages/php-laravel.md](languages/php-laravel.md) | Qualquer PHP, Blade, rota, model, configuração |
| [languages/javascript.md](languages/javascript.md) | React e TypeScript, seções React e DOM |
| [infrastructure/docker.md](infrastructure/docker.md) | `Dockerfile`, `compose.yml`, `docker/` |

## Pesquise tudo, relate só o pedido

- **Relate** apenas sobre o arquivo, diff ou parte que a pessoa pediu. Sem escopo dito, use o diff atual; sem diff, o projeto.
- **Pesquise** o código inteiro antes de afirmar: de onde o valor vem, que validação passou, que middleware roda, o que está configurado.

Problema grave fora do escopo entra em uma linha, no fim.

## Confiança

| Nível | Critério | O que fazer |
| --- | --- | --- |
| **Alta** | Código vulnerável e entrada controlada pelo atacante, com o caminho conferido | Relatar com gravidade |
| **Média** | Código vulnerável, origem da entrada incerta | "Precisa confirmar", com a pergunta exata |
| **Baixa** | Teoria ou reforço genérico | Não relatar |

Configuração tem régua própria: relate quando o valor **que vai para produção** expõe algo. `APP_DEBUG=true` no `.env.example` é ambiente local; o mesmo valor em arquivo de deploy é achado.

## Processo

1. **Entenda a mudança.** Que entrada nova existe? Que dado sai? Que confiança mudou de lugar?
2. **Siga o dado.** Da requisição ao ponto perigoso: SQL, HTML, URL, comando, arquivo, log, requisição externa.
3. **Procure a proteção.** Form Request, Eloquent, escape do JSX, middleware do grupo `web`. Leia o código da versão instalada em `vendor/` quando a proteção depender dela.
4. **Prove.** Escreva a requisição ou o valor que explora. Quando couber, faça um teste PHPUnit que falha hoje. Se não consegue descrever o ataque, a confiança não é alta.
5. **Relate** no formato abaixo.

Trabalhe só no ambiente local. Não teste sites de terceiros, inclusive os da Receita, e não coloque segredo real no relatório.

## O que olhar, pelo OWASP Top 10:2025

| Categoria | Neste projeto | Referência |
| --- | --- | --- |
| A01 Controle de acesso (inclui SSRF) | Não há login: toda rota é pública. Rota nova que grava ou mostra dado de outra pessoa muda isso. URL da calculadora só sai de configuração | `authorization.md`, `ssrf.md` |
| A02 Configuração | Depuração, cabeçalhos, portas do Docker, servidor do Vite | `misconfiguration.md` |
| A03 Cadeia de suprimentos | Composer, npm, imagens Docker, actions, calculadora da Receita e **estas skills** | `supply-chain.md` |
| A04 Criptografia | `APP_KEY`, HTTPS, cookie seguro | `cryptography.md` |
| A05 Injeção | SQL cru das vigências, XSS por `dangerouslySetInnerHTML` e `href` | `injection.md`, `xss.md` |
| A06 Desenho | Limite de uso, valores fora do real, regra contornada no navegador | `business-logic.md` |
| A07 Autenticação | Não se aplica enquanto não houver login | `authentication.md` |
| A08 Integridade | Desserialização, calculadora presa por commit | `deserialization.md` |
| A09 Log e alerta | **Valor digitado não pode ir para log** | `logging.md`, `data-protection.md` |
| A10 Condição excepcional | Parâmetro sem vigência ou calculadora fora do ar que vira zero | `error-handling.md` |

Também em `references/`: `csrf.md`, `file-security.md`, `api-security.md`, `modern-threats.md`. Exemplos em Python e Django servem pelo conceito; a proteção equivalente está em `php-laravel.md`.

## Não relate

- Teste, código morto, comentário.
- Valor de `config()` ou `.env` como se fosse entrada do atacante.
- `{valor}` no JSX e `{{ $valor }}` no Blade: já escapam texto. Olhe `href`, `src` e script.
- Eloquent e query builder com valor em `where()`.
- Falta de login, de papel ou de política: foi decisão do projeto.
- Cabeçalho ausente no ambiente local. Ele entra na lista para publicar.

## Gravidade

| Nível | Critério | Exemplo aqui |
| --- | --- | --- |
| **Crítica** | Qualquer visitante executa código, lê o banco ou um segredo | `DB::raw()` com valor do formulário; `.env` acessível |
| **Alta** | Explorável com condição comum | XSS guardado; valores do contrato em log de terceiro |
| **Média** | Condição específica ou impacto limitado | Requisição que trava o cálculo; rota cara sem limite |
| **Baixa** | Só ajuda outro ataque | Versão exposta em cabeçalho |

Resultado errado apresentado como certo também é dano neste projeto. Se um erro engolido troca o valor do contrato, a gravidade é no mínimo média.

## Formato

```markdown
## Revisão de segurança: [escopo]

**Resultado:** X achados (Y críticos, Z altos) | **Revisado:** [arquivos] | **Fora:** [o que não foi olhado]

### 1. [Título que diz o que o atacante consegue] (gravidade)
- **Onde:** `app/…/Arquivo.php:42`
- **Categoria:** A05:2025, CWE-89
- **Ataque:** [requisição ou valor, passo a passo]
- **Impacto:** [o que se perde]
- **Correção:** [código, na menor mudança que resolve]
- **Teste:** [o que impede a volta]

### Precisa confirmar
- `arquivo:linha`: [pergunta que decide]
```

Sem achado: "Nenhuma vulnerabilidade confirmada em [escopo]", seguido do que foi olhado e do que não foi. Nunca escreva que o projeto "está seguro".
