#!/usr/bin/env bash
# Diz se dá para fazer o QA agora. Só consulta: não liga, instala nem altera nada.
# Sai com 1 se faltar algo.
cd "$(dirname "$(readlink -f "$0")")/../../../.." || exit 1

faltas=0
ok() { printf 'ok     %s\n' "$1"; }
falta() { printf 'FALTA  %s\n       → %s\n' "$1" "$2"; faltas=$((faltas + 1)); }

porta=$(sed -n 's/^APP_PORT=\([0-9]*\).*/\1/p' .env 2>/dev/null | tail -1)
porta=${porta:-8002}

if ! docker version >/dev/null 2>&1; then
    falta 'Docker' 'abra o Docker Desktop; no WSL, ligue Settings > Resources > WSL integration'
else
    ok 'Docker'
    ligados=$(docker compose ps --services --status running 2>/dev/null)
    for servico in app nginx postgres vite; do
        if grep -qx "$servico" <<<"$ligados"; then
            ok "serviço $servico"
        else
            falta "serviço $servico" 'docker compose up -d'
        fi
    done
    imagem=$(docker compose --profile qa config --images 2>/dev/null | grep '/playwright/')
    if [ -n "$imagem" ] && docker image inspect "$imagem" >/dev/null 2>&1; then
        ok 'imagem do navegador'
    else
        falta 'imagem do navegador' 'docker compose --profile qa pull playwright, depois reconecte o MCP com /mcp'
    fi
fi

codigo=$(curl -s -o /dev/null -m 10 -w '%{http_code}' "http://localhost:$porta/")
if [ "$codigo" = 200 ]; then
    ok "app em http://localhost:$porta"
else
    falta "app em http://localhost:$porta (resposta $codigo)" 'docker compose logs --tail 50 app nginx'
fi

if curl -sf -o /dev/null -m 10 http://localhost:5176/@vite/client || [ -f public/build/manifest.json ]; then
    ok 'JavaScript da tela'
else
    falta 'JavaScript da tela' 'docker compose logs --tail 50 vite'
fi

[ -w storage/app/qa ] && ok 'pasta de evidências' || falta 'pasta de evidências' 'confira o dono de storage/app/qa'

echo
[ "$faltas" -eq 0 ] && echo 'Pronto para o QA.' || { echo "$faltas item(ns) faltando."; exit 1; }
