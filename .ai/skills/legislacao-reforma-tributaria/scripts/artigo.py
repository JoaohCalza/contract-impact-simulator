#!/usr/bin/env python3
"""Mostra um artigo da coleção de normas, separando a redação vigente das anteriores.

Uso:
  artigo.py lc-214-2025 472          um artigo (aceita 156-A)
  artigo.py lc-214-2025 373-377      um intervalo
  artigo.py --buscar "redutor"       artigos que citam o termo, em toda a coleção
  artigo.py --conferir               confere o SHA-256 de cada arquivo com o manifesto

Os textos têm até 1,2 MB. Este script existe para não carregar o arquivo inteiro
e para não citar, por engano, uma redação que já foi substituída.
"""
import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

PASTA = Path(__file__).resolve().parent.parent / "legislacao"
# Linhas citadas ("> ") são texto de outra norma sendo alterada: não são artigos desta.
ARTIGO = re.compile(r"^(?:~~)?\**Art\.\s*\**\s*(\d+(?:\.\d{3})*)\s*[ºo°]?(-[A-Z])?(?![\d])")
DIVISAO = re.compile(r"^\**\s*(LIVRO|TÍTULO|CAPÍTULO|SEÇÃO|Seção|Subseção|ANEXO)\s+[IVXLC\dÚ]")
ROTULO = re.compile(r"^(?:~~)?\**(Art\.\s*[\d.]+[ºo°]?(?:-[A-Z])?|Parágrafo único|§\s*\d+[ºo°]?(?:-[A-Z])?|[IVXLC]+(?:-[A-Z])?\s*[-–]|[a-z]\\?\))")
NOVA = re.compile(r"\((?:Redação dada|Revogad[oa]|Vide)", re.IGNORECASE)


def carregar(nome):
    caminho = PASTA / (nome if nome.endswith(".md") else f"{nome}.md")
    if not caminho.is_file():
        opcoes = ", ".join(sorted(p.stem for p in PASTA.glob("*.md")))
        sys.exit(f"Norma '{nome}' não está na coleção. Disponíveis: {opcoes}")
    return caminho.read_text(encoding="utf-8").splitlines()


def blocos_de_artigos(linhas):
    """Devolve (numero, linha_inicial, linhas) de cada artigo, na ordem do arquivo."""
    atual = None
    for i, linha in enumerate(linhas, 1):
        achado = ARTIGO.match(linha)
        if achado:
            if atual:
                yield atual
            numero = achado.group(1).replace(".", "") + (achado.group(2) or "")
            atual = (numero, i, [linha])
        elif atual and DIVISAO.match(linha):
            yield atual
            atual = None
        elif atual:
            atual[2].append(linha)
    if atual:
        yield atual


def rotulo(texto):
    achado = ROTULO.match(texto)
    return re.sub(r"[\s*\\]", "", achado.group(1)) if achado else None


def marcar_redacoes(paragrafos):
    """Marca o parágrafo seguido por outro de mesmo rótulo com nova redação."""
    saida = []
    for i, texto in enumerate(paragrafos):
        seguinte = paragrafos[i + 1] if i + 1 < len(paragrafos) else ""
        substituido = rotulo(texto) and rotulo(texto) == rotulo(seguinte) and NOVA.search(seguinte)
        if texto.startswith("~~") or substituido:
            texto = "[REDAÇÃO ANTERIOR, NÃO CITAR] " + texto.strip("~")
        saida.append(texto)
    return saida


def mostrar(nome, pedido):
    linhas = carregar(nome)
    intervalo = re.fullmatch(r"(\d+)-(\d+)", pedido)
    if intervalo:
        inicio, fim = map(int, intervalo.groups())
        serve = lambda n: inicio <= int(n.split("-")[0]) <= fim
    else:
        alvo = pedido.upper().replace(".", "")
        serve = lambda n: n == alvo

    paragrafos, primeira = [], None
    for numero, linha, corpo in blocos_de_artigos(linhas):
        if serve(numero):
            primeira = primeira or linha
            # Une linhas quebradas no meio da frase; linha em branco separa parágrafos.
            for trecho in re.split(r"\n\s*\n", "\n".join(corpo)):
                if trecho.strip():
                    paragrafos.append(trecho.strip())
    if not paragrafos:
        sys.exit(f"Art. {pedido} não encontrado em {nome}. Não responda de memória: confira a fonte oficial.")

    dados = {a["arquivo"]: a for a in manifesto()["arquivos"]}
    info = dados.get(f"{nome.removesuffix('.md')}.md", {})
    print(f"{info.get('norma', nome)} | convertido em {info.get('data_conversao', '?')} | status {info.get('status', '?')}")
    print(f"{info.get('origem', '')}\nlinha {primeira} de {nome.removesuffix('.md')}.md\n")
    marcados = marcar_redacoes(paragrafos)
    print("\n\n".join(marcados))
    if any(NOVA.search(p) for p in paragrafos):
        print("\nAVISO: este trecho tem redação alterada por norma posterior. A marcação automática só pega "
              "versões vizinhas; leia as notas entre parênteses antes de citar.")


def buscar(termo):
    padrao = re.compile(re.escape(termo), re.IGNORECASE)
    total = 0
    for caminho in sorted(PASTA.glob("*.md")):
        achados = {}
        for numero, linha, corpo in blocos_de_artigos(carregar(caminho.name)):
            trecho = next((t for t in corpo if padrao.search(t)), None)
            if trecho and numero not in achados:
                pos = padrao.search(trecho).start()
                achados[numero] = (linha, " ".join(trecho[max(0, pos - 60):pos + 100].split()))
        if achados:
            print(f"\n{caminho.stem}")
            for numero, (linha, trecho) in list(achados.items())[:15]:
                print(f"  art. {numero} (linha {linha}): …{trecho}…")
            if len(achados) > 15:
                print(f"  e mais {len(achados) - 15} artigos; use um termo mais específico")
        total += len(achados)
    if not total:
        sys.exit(f"'{termo}' não aparece na coleção.")


def manifesto():
    return json.loads((PASTA / "manifest.json").read_text(encoding="utf-8"))


def conferir():
    registrados = {a["arquivo"]: a["sha256"] for a in manifesto()["arquivos"]}
    falhas = 0
    for caminho in sorted(PASTA.glob("*.md")):
        hash_atual = hashlib.sha256(caminho.read_bytes()).hexdigest()
        ok = registrados.pop(caminho.name, None) == hash_atual
        falhas += not ok
        print(f"{'ok      ' if ok else 'DIVERGE '} {caminho.name}")
    for ausente in registrados:
        falhas += 1
        print(f"AUSENTE  {ausente}")
    sys.exit(1 if falhas else 0)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("norma", nargs="?")
    parser.add_argument("artigo", nargs="?")
    parser.add_argument("--buscar", metavar="TERMO")
    parser.add_argument("--conferir", action="store_true")
    args = parser.parse_args()
    if args.conferir:
        conferir()
    elif args.buscar:
        buscar(args.buscar)
    elif args.norma and args.artigo:
        mostrar(args.norma, args.artigo)
    else:
        parser.print_help()
        sys.exit(2)


if __name__ == "__main__":
    main()
