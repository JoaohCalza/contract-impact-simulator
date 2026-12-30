#!/usr/bin/env python3
"""Calcula o contraste entre duas cores pela fórmula da WCAG 2.2.

Uso:
  contraste.py "#595959" "#ffffff"
  contraste.py "oklch(0.45 0.12 250)" "#fff"

Aceita #rgb, #rrggbb e oklch(L C H), com L de 0 a 1 ou em porcentagem.
Sai com código 1 se não atinge 4,5:1. Não aceita transparência: use a cor final.
"""
import math
import re
import sys


def linear(canal):
    return canal / 12.92 if canal <= 0.04045 else ((canal + 0.055) / 1.055) ** 2.4


def hex_para_linear(texto):
    digitos = texto[1:]
    if len(digitos) == 3:
        digitos = "".join(d * 2 for d in digitos)
    return [linear(int(digitos[i:i + 2], 16) / 255) for i in (0, 2, 4)]


def oklch_para_linear(texto):
    achado = re.fullmatch(r"oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*\)", texto)
    if not achado:
        sys.exit(f"Cor não reconhecida: {texto}")
    luz = float(achado.group(1)) / (100 if achado.group(2) else 1)
    croma, matiz = float(achado.group(3)), math.radians(float(achado.group(4)))
    a, b = croma * math.cos(matiz), croma * math.sin(matiz)
    l = (luz + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (luz - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (luz - 0.0894841775 * a - 1.2914855480 * b) ** 3
    rgb = [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
    ]
    if any(c < -0.001 or c > 1.001 for c in rgb):
        print(f"aviso: {texto} está fora do sRGB; o navegador pode mostrar outra cor", file=sys.stderr)
    return [min(1.0, max(0.0, c)) for c in rgb]


def luminancia(cor):
    cor = cor.strip().lower()
    if re.fullmatch(r"#([0-9a-f]{3}|[0-9a-f]{6})", cor):
        rgb = hex_para_linear(cor)
    else:
        rgb = oklch_para_linear(cor)
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    maior, menor = sorted(map(luminancia, sys.argv[1:]), reverse=True)
    razao = (maior + 0.05) / (menor + 0.05)
    # Trunca em vez de arredondar: 4,499 não atinge 4,5.
    print(f"{math.floor(razao * 100) / 100:.2f}:1")
    for nome, minimo in (("texto normal (AA)", 4.5), ("texto grande, borda, foco e gráfico (AA)", 3.0)):
        print(f"{'passa ' if razao >= minimo else 'FALHA '} {nome}: mínimo {minimo}:1")
    sys.exit(0 if razao >= 4.5 else 1)


if __name__ == "__main__":
    main()
