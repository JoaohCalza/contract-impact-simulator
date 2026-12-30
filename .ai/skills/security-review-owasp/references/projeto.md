# Segurança deste projeto

Conferido no código em 29/12/2026. Se a mudança em revisão contraria uma linha daqui, atualize a linha.

**Contém:** o que proteger; entradas; armadilhas já confirmadas; decisões aceitas; lista para publicar; GitHub Actions; skills.

## O que proteger

1. **Privacidade de quem simula.** Valor de contrato é dado comercial. A promessa do projeto é que nada digitado vai para log ou serviço externo.
2. **O número certo.** Resultado adulterado ou calculado pela metade engana quem decide.
3. **O computador de quem clona.** Dependência, imagem Docker e script rodam na máquina da pessoa.
4. **O servidor**, quando o projeto for publicado.

## Por onde se entra

| Entrada | Quem controla | Cuidado |
| --- | --- | --- |
| Formulário da simulação | Qualquer visitante | Tipo, faixa e tamanho no Form Request; limite de uso |
| URL e cabeçalhos | Qualquer visitante | Não refletir; não confiar em `X-Forwarded-*` sem proxy configurado |
| Resposta da calculadora | Container nosso | Conferir formato e `estadoItem`; tempo limite |
| Tabelas de parâmetros | Seeder versionado | `fonte_url` vira link: só `https://` |
| `composer.lock`, `package-lock.json`, imagens | Terceiros | Revisar diferença; auditoria |
| Skills em `.ai/skills` | Terceiros e nós | São instruções executadas por um agente |

## Armadilhas confirmadas nas versões instaladas

**Valores do contrato em lugar errado:**

- Simulação por `GET` põe os valores na URL, e a URL vai para o log do Nginx, o histórico e o cabeçalho `Referer`. Use `POST`. Isso vale mais que a regra "estado na URL" da `web-design-guidelines`.
- `QueryException` monta a mensagem com os valores da consulta. Gravar a simulação no banco coloca o contrato no log na primeira falha.
- `RequestException` inclui o começo da resposta. Se a calculadora repetir a entrada, ela vai para o log.
- Erro de validação guarda os campos na sessão (`withInput`), em arquivo no servidor. Senhas são excluídas por padrão; valores de contrato, não. Aceite por escrito ou inclua em `dontFlash`.
- O Inertia guarda as props no histórico do navegador. Em computador compartilhado, `INERTIA_ENCRYPT_HISTORY=true` protege, e só funciona com HTTPS.

**Entrada que passa por engano:**

- A regra `numeric` aceita `1e5000`, e o `BigDecimal` expande o expoente inteiro. Um expoente enorme gasta memória. Use `decimal:0,2` com `gt` e `max`.
- `BigDecimal::of()` com `float` perde os centavos em arquivo sem `strict_types`.

**Proteção que some sem aviso:**

- O CSRF não roda em teste: a suíte passa mesmo com a rota excluída. Confira `bootstrap/app.php` na revisão.
- `DB_*` em `environment` no `compose.yml` passa por cima do `phpunit.xml`, e o teste roda contra o banco de desenvolvimento.

## Decisões aceitas

Não relate de novo. Se a condição da direita deixar de valer, a decisão cai.

| Decisão | Vale enquanto |
| --- | --- |
| Sem login | Nada for guardado por pessoa |
| Portas do Docker só em `127.0.0.1` | Ninguém trocar por `0.0.0.0` |
| Vite escuta em `0.0.0.0` dentro do container | A porta publicada continuar em `127.0.0.1` |
| Imagens Docker por tag | O ambiente for só de desenvolvimento |
| `ignore-scripts=true` no `.npmrc` | Nenhum pacote precisar de script. Não remova para "fazer funcionar": libere o pacote específico e registre o motivo |

## Antes de publicar

O ambiente do Docker é de desenvolvimento. Publicar pede, no mínimo:

- [ ] `APP_ENV=production`, `APP_DEBUG=false`, `APP_KEY` própria, `LOG_LEVEL=warning`
- [ ] HTTPS, `SESSION_SECURE_COOKIE=true`, `Strict-Transport-Security`
- [ ] `Content-Security-Policy` com nonce do Vite, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `frame-ancestors 'none'`
- [ ] Limite de uso na rota da simulação e na calculadora
- [ ] Senha do banco trocada, porta do PostgreSQL fechada
- [ ] `upload_max_filesize` e `post_max_size` reduzidos: hoje são 20M e 25M, e não há envio de arquivo
- [ ] Log do Nginx sem corpo de requisição e com prazo para apagar
- [ ] `composer audit` e `npm audit` sem falha explorável
- [ ] Página de erro sem detalhe técnico, testada com o banco e a calculadora desligados
- [ ] Sem `.env`, `.git`, `storage` ou `public/hot` acessíveis pelo navegador

## GitHub Actions (etapa 4)

- `permissions: contents: read` no topo; aumente só no job que precisa.
- Action presa pelo SHA completo, com a versão em comentário. Confira se o SHA pertence ao repositório oficial: commit de um fork também responde pelo mesmo endereço.
- `pull_request`, não `pull_request_target`. O segundo roda com permissão do repositório sobre código de estranho.
- Título de PR, nome de branch e comentário entram por `env:`, nunca direto em `run:`.
- `npm ci` e `composer install`, que respeitam o arquivo de trava. `npm install` e `composer update` mudam versão no meio do teste.
- Dependabot para `composer`, `npm`, `docker` e `github-actions`.

## Skills de terceiros

Uma skill é texto que um agente obedece com acesso ao terminal. Trate como dependência:

1. Origem e commit em `ORIGEM.md`.
2. Ao atualizar, leia a diferença inteira antes de copiar.
3. Desconfie de pedido para baixar e executar algo, ler `.env` ou `~/.ssh`, enviar dado, instalar conector ou ignorar regra do projeto.
4. Script incluído é lido antes da primeira execução.

## Fontes

- [OWASP Top 10:2025](https://owasp.org/Top10/2025/)
- [OWASP Laravel Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Laravel_Cheat_Sheet.html)
- [OWASP ASVS 5.0.0](https://owasp.org/www-project-application-security-verification-standard/), para lista de requisitos verificáveis
- [GitHub: uso seguro de Actions](https://docs.github.com/en/actions/reference/security/secure-use)
