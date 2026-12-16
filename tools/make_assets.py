#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460) a partir da saída
REAL de `./bin/ara965 demo` — classes e margens parseadas na hora.
Cena: clareira ao amanhecer, pássaros no galho com balões de som em
ondas e o caderno de campo com a classificação."""
import math
import re
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parent.parent
L, A = 820, 460
FD = "/usr/share/fonts/truetype/dejavu/"


def fonte(nome, tam):
    return ImageFont.truetype(FD + nome, tam)


SERIF_B = lambda t: fonte("DejaVuSerif-Bold.ttf", t)  # noqa: E731
SERIF_I = lambda t: fonte("DejaVuSerif.ttf", t)  # noqa: E731
MONO = lambda t: fonte("DejaVuSansMono.ttf", t)  # noqa: E731

CORES_CLASSE = {"alarme": (176, 58, 58), "contato": (46, 111, 142),
                "cortejo": (194, 105, 30), "territorial": (91, 74, 138)}
PASSAROS = [(150, 208, (46, 111, 142), (242, 193, 78)),
            (320, 188, (176, 58, 58), (246, 232, 200)),
            (480, 176, (194, 105, 30), (127, 176, 105)),
            (620, 202, (91, 74, 138), (216, 226, 239))]


def ler_demo():
    saida = subprocess.run([str(RAIZ / "bin" / "ara965"), "demo"],
                           capture_output=True, text=True, check=True, cwd=RAIZ).stdout
    chamados = [(cid, esp, classe, float(margem)) for cid, esp, classe, margem
                in re.findall(r"chamado (\w+) especie=(\S+) classe=(\w+) "
                              r"distancia=[\d.]+ margem=([\d.]+)", saida)]
    resumo = re.search(r"^resumo: (.+)$", saida, re.M).group(1)
    if len(chamados) != 8:
        sys.exit(f"demo inesperada: {len(chamados)} chamados")
    return chamados, resumo


def passaro(d, x, y, corpo, peito, fase):
    # balões de som: arcos concêntricos à frente do bico
    for k in range(3):
        r = 24 + k * 20 + fase * 4
        caixa = [x + 62 - r, y - 18 - r * 0.62, x + 62 + r, y - 18 + r * 0.62]
        d.arc(caixa, start=-52, end=52, fill=(176, 58, 58), width=4)
    d.polygon([(x - 28, y + 6), (x - 64, y + 24), (x - 24, y + 24)], fill=corpo)
    d.ellipse([x - 34, y - 22, x + 34, y + 22], fill=corpo)
    d.ellipse([x - 16, y - 7, x + 22, y + 15], fill=peito)
    d.ellipse([x + 16, y - 34, x + 46, y - 4], fill=corpo)
    d.polygon([(x + 44, y - 22), (x + 66, y - 15), (x + 44, y - 9)], fill=(224, 138, 46))
    d.ellipse([x + 33, y - 26, x + 39, y - 20], fill=(16, 34, 44))
    d.line([(x - 4, y + 20), (x - 4, y + 32)], fill=(91, 66, 48), width=3)
    d.line([(x + 10, y + 20), (x + 10, y + 32)], fill=(91, 66, 48), width=3)


def cena(dados, fase=2, revelados=8):
    chamados, resumo = dados
    img = Image.new("RGB", (L, A), (246, 232, 200))
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([724, 26, 796, 98], fill=(242, 193, 78))
    for x, y, r, cor in [(60, 130, 86, (127, 174, 109)), (180, 96, 66, (127, 174, 109)),
                         (700, 112, 80, (127, 174, 109)), (110, 182, 74, (74, 124, 67)),
                         (742, 184, 78, (74, 124, 67)), (252, 138, 48, (74, 124, 67))]:
        d.ellipse([x - r, y - r, x + r, y + r], fill=cor)
    d.text((30, 18), "ARA 965 · Clareira ao Amanhecer", font=SERIF_B(24),
           fill=(35, 64, 31))
    d.text((30, 50), "Linguagem Animal — chamados fictícios, simulação rotulada",
           font=SERIF_I(14), fill=(71, 96, 60))
    # chão e galho
    d.polygon([(0, 316), (260, 292), (540, 310), (820, 300), (820, 340), (0, 340)],
              fill=(93, 148, 85))
    d.line([(40, 242), (700, 214)], fill=(91, 66, 48), width=11)
    d.line([(300, 228), (520, 196)], fill=(91, 66, 48), width=7)
    for i, (x, y, corpo, peito) in enumerate(PASSAROS):
        passaro(d, x, y, corpo, peito, (fase + i) % 3)
    # caderno de campo
    d.rounded_rectangle([30, 336, 790, 442], 8, fill=(253, 246, 234),
                        outline=(203, 184, 148), width=2)
    for y in range(362, 436, 25):
        d.line([(44, y), (776, y)], fill=(214, 226, 200), width=1)
    d.text((46, 346), f"CADERNO DE CAMPO · {resumo}", font=SERIF_B(14),
           fill=(71, 96, 60))
    for i, (cid, especie, classe, margem) in enumerate(chamados[:revelados]):
        x = 46 + (i % 4) * 188
        y = 374 + (i // 4) * 34
        d.ellipse([x, y + 3, x + 12, y + 15], fill=CORES_CLASSE[classe])
        d.text((x + 18, y), f"{cid} {classe}", font=MONO(13), fill=(35, 64, 31))
        d.text((x + 18, y + 16), f"margem {margem:.3f}".replace(".", ","),
               font=MONO(11), fill=(122, 100, 72))
    return img


def main():
    dados = ler_demo()
    cena(dados).save(RAIZ / "assets" / "print.png")
    quadros = []
    for i in range(12):
        quadros.append(cena(dados, fase=i % 3, revelados=min(8, 2 + i)))
    quadros[0].save(RAIZ / "assets" / "demo.gif", save_all=True,
                    append_images=quadros[1:], duration=420, loop=0)
    print("assets gerados: print.png e demo.gif (12 quadros)")


if __name__ == "__main__":
    main()
