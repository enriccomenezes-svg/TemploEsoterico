"""Gerador da biblioteca de símbolos do Templo Esotérico.

Fonte única de verdade: cada símbolo é desenhado aqui, em traço fino, numa grade
de 64 x 64 (as composições largas usam outra largura). Rodar

    python simbolos/gerar.py

gera
    simbolos/svg/<id>.svg   um arquivo avulso por símbolo, para reutilizar
    simbolos/simbolos.js    o sprite que o site injeta na página

Estilo comum: sem preenchimento, traço em currentColor, pontas e junções
arredondadas, traço que não escala (vector-effect), de modo que o símbolo tem a
mesma espessura de linha em qualquer tamanho. Só pontos e áreas iluminadas usam
preenchimento.
"""
import json
import math
import os
import re

AQUI = os.path.dirname(os.path.abspath(__file__))
SIMBOLOS = {}  # id -> (nome, largura, altura, markup)


def f(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s == "-0" else s


def sym(id_, nome, markup, w=64, h=64):
    SIMBOLOS[id_] = (nome, w, h, markup)


def polar(cx, cy, r, deg):
    a = math.radians(deg - 90)
    return cx + r * math.cos(a), cy + r * math.sin(a)


def poly(pts, close=True):
    d = "M" + " L".join(f"{f(x)} {f(y)}" for x, y in pts)
    return d + (" Z" if close else "")


def path(d, extra=""):
    return f'<path d="{d}"{extra}/>'


def circle(cx, cy, r, fill=False):
    e = ' fill="currentColor" stroke="none"' if fill else ""
    return f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}"{e}/>'


def line(x1, y1, x2, y2):
    return f'<line x1="{f(x1)}" y1="{f(y1)}" x2="{f(x2)}" y2="{f(y2)}"/>'


def star(cx, cy, R, n, step, rot=0):
    """Polígono estrelado {n/step}, ponta para cima."""
    pts = [polar(cx, cy, R, rot + i * 360 / n) for i in range(n)]
    out, seen = [], set()
    for start in range(n):
        if start in seen:
            continue
        k, ring = start, []
        while k not in seen:
            seen.add(k)
            ring.append(pts[k])
            k = (k + step) % n
        out.append(path(poly(ring)))
    return "".join(out)


def place(id_, x, y, size):
    """Coloca um símbolo já definido dentro de outro (composição)."""
    _, w, _, m = SIMBOLOS[id_]
    return f'<g transform="translate({f(x)} {f(y)}) scale({f(size / w)})">{m}</g>'


# ───────────── Astrologia: os sete planetas clássicos (= os sete metais) ─────────────
sym("sol", "Sol ☉ (ouro)", circle(32, 32, 18) + circle(32, 32, 2.6, True))
sym("lua", "Lua ☽ (prata)", path("M26 13 A20 20 0 1 1 26 51 A24 24 0 0 0 26 13 Z"))
sym("mercurio", "Mercúrio ☿ (mercúrio)",
    path("M24 14 A8 8 0 0 0 40 14") + circle(32, 31, 9) + line(32, 40, 32, 55) + line(25, 48, 39, 48))
sym("venus", "Vênus ♀ (cobre)", circle(32, 23, 12) + line(32, 35, 32, 55) + line(24, 46, 40, 46))
sym("marte", "Marte ♂ (ferro)", circle(27, 37, 13) + line(36.2, 27.8, 49, 15) + path("M38 15 L49 15 L49 26", ' fill="none"'))
sym("jupiter", "Júpiter ♃ (estanho)",
    path("M17 22 C17 12 30 11 30 20 C30 28 23 34 15 41 L49 41") + line(41, 12, 41, 54))
sym("saturno", "Saturno ♄ (chumbo)",
    line(24, 9, 24, 42) + line(16, 17, 32, 17) + path("M24 31 C28 24 41 23 41 33 C41 41 33 44 34 51 C35 56 40 56 43 52"))
PLANETAS = ["saturno", "jupiter", "marte", "sol", "venus", "mercurio", "lua"]  # ordem caldeia

# ───────────── Os doze signos ─────────────
sym("aries", "Áries ♈", path("M32 54 L32 26 C32 12 13 10 13 22 C13 28 17 31 21 30") +
    path("M32 26 C32 12 51 10 51 22 C51 28 47 31 43 30"))
sym("touro", "Touro ♉", circle(32, 40, 12) + path("M13 13 C16 25 25 28 32 28 C39 28 48 25 51 13"))
sym("gemeos", "Gêmeos ♊", path("M17 14 C26 18 38 18 47 14") + path("M17 50 C26 46 38 46 47 50") +
    line(26, 17, 26, 47) + line(38, 17, 38, 47))
sym("cancer", "Câncer ♋", circle(20, 25, 6) + path("M20 19 C32 12 45 14 53 22") +
    circle(44, 39, 6) + path("M44 45 C32 52 19 50 11 42"))
sym("leao", "Leão ♌", circle(20, 37, 7) + path("M25 32 C19 21 26 12 34 12 C44 12 47 22 41 32 C36 40 36 48 42 51 C46 52 51 49 51 44"))
sym("virgem", "Virgem ♍", path("M11 20 C14 17 18 18 18 24 L18 50") + path("M18 26 C18 17 28 17 28 26 L28 50") +
    path("M28 26 C28 17 38 17 38 26 L38 50") + path("M38 33 C44 26 53 31 50 40 C47 48 40 50 34 56"))
sym("libra", "Libra ♎", line(11, 50, 53, 50) + path("M11 40 L23 40 C18 32 22 21 32 21 C42 21 46 32 41 40 L53 40"))
sym("escorpiao", "Escorpião ♏", path("M11 20 C14 17 18 18 18 24 L18 48") + path("M18 26 C18 17 28 17 28 26 L28 48") +
    path("M28 26 C28 17 38 17 38 26 L38 44 C38 51 45 51 52 46") + path("M45 44 L52 46 L50 39", ' fill="none"'))
sym("sagitario", "Sagitário ♐", line(13, 51, 50, 14) + path("M33 14 L50 14 L50 31", ' fill="none"') + line(22, 30, 34, 42))
sym("capricornio", "Capricórnio ♑", path("M10 20 L20 46 L29 21 C31 14 40 14 40 22 L40 41 C40 50 52 50 52 42 C52 35 45 34 41 41 C37 47 33 52 26 55"))
sym("aquario", "Aquário ♒", path("M11 28 L19 21 L27 28 L35 21 L43 28 L51 21") + path("M13 43 L21 36 L29 43 L37 36 L45 43 L53 36"))
sym("peixes", "Peixes ♓", path("M18 11 C29 23 29 41 18 53") + path("M46 11 C35 23 35 41 46 53") + line(22, 32, 42, 32))
SIGNOS = ["aries", "touro", "gemeos", "cancer", "leao", "virgem", "libra", "escorpiao", "sagitario", "capricornio", "aquario", "peixes"]

# ───────────── Alquimia ─────────────
sym("fogo", "Fogo 🜂", path("M32 11 L52 47 L12 47 Z"))
sym("agua", "Água 🜄", path("M12 17 L52 17 L32 53 Z"))
sym("ar", "Ar 🜁", path("M32 11 L52 47 L12 47 Z") + line(14, 33, 50, 33))
sym("terra", "Terra 🜃", path("M12 17 L52 17 L32 53 Z") + line(14, 31, 50, 31))
sym("quatro-elementos", "Os quatro elementos",
    place("fogo", 3, 2, 29) + place("agua", 32, 2, 29) + place("ar", 3, 33, 29) + place("terra", 32, 33, 29))
sym("enxofre", "Enxofre 🜍", path("M32 8 L46 33 L18 33 Z") + line(32, 33, 32, 57) + line(23, 45, 41, 45))
sym("sal", "Sal 🜔", circle(32, 32, 18) + line(14, 32, 50, 32))
sym("tria-prima", "Tria prima: enxofre, mercúrio e sal",
    place("enxofre", 0, 0, 64) + place("mercurio", 64, 0, 64) + place("sal", 128, 0, 64), 192, 64)
sym("sete-metais", "Os sete metais planetários",
    "".join(place(p, 4 + i * 64, 4, 56) for i, p in enumerate(PLANETAS)), 448, 64)

# Quadratura do círculo: círculo e quadrado de mesma área (lado = r·√π)
_r = 20
_q = _r * math.sqrt(math.pi)
sym("quadratura-circulo", "Quadratura do círculo",
    circle(32, 32, _r) + f'<rect x="{f(32 - _q / 2)}" y="{f(32 - _q / 2)}" width="{f(_q)}" height="{f(_q)}"/>' +
    circle(32, 32, 1.6, True))

# Pedra filosofal: o diagrama do emblema XXI da Atalanta Fugiens (Maier, 1617):
# círculo ⊃ triângulo ⊃ quadrado ⊃ círculo
_R, _c = 27, 33.5
_s3 = _R * math.sqrt(3)
_h = 1.5 * _R
_base = _c + _R / 2
_sq = _s3 * _h / (_s3 + _h)
sym("pedra-filosofal", "Pedra filosofal (Maier, emblema XXI)",
    circle(32, _c, _R) +
    path(poly([(32, _c - _R), (32 + _s3 / 2, _base), (32 - _s3 / 2, _base)])) +
    f'<rect x="{f(32 - _sq / 2)}" y="{f(_base - _sq)}" width="{f(_sq)}" height="{f(_sq)}"/>' +
    circle(32, _base - _sq / 2, _sq / 2) + circle(32, _base - _sq / 2, 1.5, True))

# Rebis (Azoth, 1613): um corpo, duas cabeças; o lado masculino segura o compasso, o feminino o esquadro
sym("rebis", "Rebis",
    circle(27, 14, 5) + circle(37, 14, 5) +
    path("M28 20 L36 20 L46 56 L18 56 Z") +
    path("M27 25 L14 19") + path("M37 25 L50 19") +
    circle(13, 17, 1.6) + line(12.4, 18.5, 7, 35) + line(13.6, 18.5, 19, 35) +   # compasso (lado masculino)
    path("M50 19 L50 5 L53 5 L53 16 L60 16 L60 19 Z"))                             # esquadro (lado feminino)

# ───────────── Hermetismo ─────────────
def _serpente(sign):
    pts = []
    for i in range(41):
        y = 53 - i * 0.75 * (53 - 23) / 30
        x = 32 + sign * 8 * math.sin((53 - y) / 30 * 3 * math.pi)
        pts.append((x, y))
    d = "M" + " L".join(f"{f(x)} {f(y)}" for x, y in pts)
    hx, hy = pts[-1]
    return path(d, ' fill="none"') + f'<ellipse cx="{f(hx + sign * -2.2)}" cy="{f(hy - 1.6)}" rx="2.6" ry="1.7"/>'


sym("caduceu", "Caduceu de Hermes",
    line(32, 13, 32, 59) + circle(32, 10, 3) +
    path("M30 16 C24 10 15 9 8 11 C14 13 18 15 21 17 C17 17 13 19 11 22 C17 22 24 21 30 19") +
    path("M34 16 C40 10 49 9 56 11 C50 13 46 15 43 17 C47 17 51 19 53 22 C47 22 40 21 34 19") +
    _serpente(1) + _serpente(-1))

sym("tabua-esmeralda", "Tábua de Esmeralda",
    path("M15 57 L15 21 A17 17 0 0 1 49 21 L49 57 Z") + path("M19 57 L19 22 A13 13 0 0 1 45 22 L45 57") +
    "".join(line(23, y, 23 + w, y) for y, w in [(24, 18), (29, 14), (34, 18), (39, 11), (44, 16), (49, 9)]) +
    circle(32, 14.5, 1.4, True))

sym("como-em-cima", "O que está em cima é como o que está embaixo",
    path("M32 6 L51 30 L13 30 Z") + path("M13 34 L51 34 L32 58 Z") + line(6, 32, 58, 32))


def _ouroboros():
    c, rc = 32, 20
    P = lambda a, r: f"{f(c + r * math.cos(math.radians(a - 90)))} {f(c + r * math.sin(math.radians(a - 90)))}"
    w = lambda t: 4.2 - 3.6 * t  # largura do corpo: do pescoço à cauda
    a0, a1 = 25, 350  # pescoço → ponta da cauda (sentido horário a partir do topo)
    n = 64
    outer = [P(a0 + (a1 - a0) * i / n, rc + w(i / n)) for i in range(n + 1)]
    inner = [P(a0 + (a1 - a0) * i / n, rc - w(i / n)) for i in range(n, -1, -1)]
    body = "M" + " L".join(outer + inner) + " Z"
    # cabeça vira para trás (anti-horário) e morde a cauda
    head = [(25, 24.4), (14, 25.8), (2, 25.2), (-8, 23.4), (-14, 21.4), (-6, 20.3), (-14, 18.6), (-8, 16.6), (2, 15), (14, 14.4), (25, 15.6)]
    hd = "M" + " L".join(P(a, r) for a, r in head) + " Z"
    eye = P(8, 22.2).split()
    return path(body) + path(hd) + circle(float(eye[0]), float(eye[1]), 1.1, True)


sym("ouroboros", "Ouroboros", _ouroboros())

# ───────────── Cabala ─────────────
_S = [(1, 0), (2, .6), (0, .6), (2, 1.6), (0, 1.6), (1, 2.1), (2, 3.1), (0, 3.1), (1, 3.6), (1, 4.6)]
_E = [(0, 1), (0, 2), (0, 5), (1, 2), (1, 5), (1, 3), (2, 5), (2, 4), (3, 4), (3, 5), (3, 6), (4, 5), (4, 7), (5, 6), (5, 8), (5, 7), (6, 7), (6, 8), (6, 9), (7, 8), (7, 9), (8, 9)]


def _arvore():
    X = lambda c: 14 + c * 18
    Y = lambda r: 6 + r * 11
    rr = 3.6
    o = ""
    for a, b in _E:
        x1, y1, x2, y2 = X(_S[a][0]), Y(_S[a][1]), X(_S[b][0]), Y(_S[b][1])
        L = math.hypot(x2 - x1, y2 - y1)
        ux, uy = (x2 - x1) / L, (y2 - y1) / L
        o += line(x1 + ux * rr, y1 + uy * rr, x2 - ux * rr, y2 - uy * rr)
    for c, r in _S:
        o += circle(X(c), Y(r), rr)
    return o


sym("arvore-da-vida", "Árvore da Vida (10 sefirot, 22 caminhos)", _arvore())
# As três letras-mães do Sefer Yetzirah, em escrita quadrada
sym("aleph", "Álef א", path("M17 13 L47 51") + path("M29.6 29 C38 28 45 23 44 13") + path("M33.5 33.9 C27 33 22 37 22 44 L21 51") +
    line(14, 13, 20, 13) + line(41, 13, 47, 13) + line(17, 51, 25, 51))
sym("mem", "Mem מ", path("M13 13 L19 19 L40 19 C46 19 49 23 49 29 L49 51 L30 51") + path("M21 19 L16 51"))
sym("shin", "Shin ש", path("M50 12 L50 44 C50 49 47 51 42 51 L26 51 C17 51 14 40 13 12") + path("M32 12 C33 24 31 34 24 45") +
    line(10, 12, 16, 12) + line(29, 12, 35, 12) + line(47, 12, 53, 12))
sym("letras-maes", "Letras-mães: Álef, Mem, Shin",
    place("shin", 0, 0, 64) + place("mem", 64, 0, 64) + place("aleph", 128, 0, 64), 192, 64)

# ───────────── Geometria sagrada ─────────────
def _hex_lattice(rmax):
    pts = []
    for i in range(-rmax, rmax + 1):
        for j in range(-rmax, rmax + 1):
            if abs(i) <= rmax and abs(j) <= rmax and abs(i + j) <= rmax:
                pts.append((i, j))
    return pts


_rf = 9
sym("flor-da-vida", "Flor da Vida",
    "".join(circle(32 + _rf * (i + j / 2), 32 + _rf * j * math.sqrt(3) / 2, _rf) for i, j in _hex_lattice(2)) +
    circle(32, 32, 3 * _rf))
sym("semente-da-vida", "Semente da Vida",
    circle(32, 32, 11) + "".join(circle(*polar(32, 32, 11, k * 60), 11) for k in range(6)) + circle(32, 32, 22))


def _metatron():
    r = 4.4
    pts = [(32, 32)] + [polar(32, 32, 2 * r * m, k * 60) for m in (1, 2) for k in range(6)]
    o = "".join(line(*pts[a], *pts[b]) for a in range(13) for b in range(a + 1, 13))
    return o + "".join(circle(x, y, r) for x, y in pts)


sym("cubo-metatron", "Cubo de Metatron", _metatron())
sym("vesica-piscis", "Vesica piscis", circle(25, 32, 14) + circle(39, 32, 14))
sym("hexagrama", "Hexagrama", star(32, 32, 25, 6, 2))
sym("pentagrama", "Pentagrama", star(32, 33, 25, 5, 2))
sym("estrela-oito", "Estrela de oito pontas", star(32, 32, 25, 8, 3))


def _espiral():
    x0, y0, w, h = 4.5, 15, 55, 34
    sizes = [34, 21, 13, 8, 5, 3, 2, 1]
    rects, arcs = [], []
    x, y = x0, y0
    pos = (x, y + 34)
    d = f"M{f(pos[0])} {f(pos[1])}"
    W, H = w, h
    for k, s in enumerate(sizes):
        side = k % 4
        if side == 0:    # corta à esquerda
            sq = (x, y); end = (x + s, y); x += s; W -= s
        elif side == 1:  # corta em cima
            sq = (x, y); end = (x + s, y + s); y += s; H -= s
        elif side == 2:  # corta à direita
            sq = (x + W - s, y); end = (x + W - s, y + s); W -= s
        else:            # corta embaixo
            sq = (x, y + H - s); end = (x, y + H - s); H -= s
        rects.append(f'<rect x="{f(sq[0])}" y="{f(sq[1])}" width="{s}" height="{s}"/>')
        d += f" A{s} {s} 0 0 1 {f(end[0])} {f(end[1])}"
    return f'<rect x="{x0}" y="{y0}" width="{w}" height="{h}"/>' + "".join(rects) + path(d)


sym("espiral-aurea", "Espiral áurea", _espiral())
sym("tetraktys", "Tetraktys",
    "".join(circle(32 + (k - r / 2) * 11, 14 + r * 11.5, 3.2, r == 0) for r in range(4) for k in range(r + 1)))


def _heptagrama():
    P = [polar(32, 32, 25.5, i * 360 / 7) for i in range(7)]
    o = star(32, 32, 17, 7, 3)
    for i, p in enumerate(PLANETAS):
        x, y = P[i]
        o += place(p, x - 5.5, y - 5.5, 11)
    return o


# ───────────── Tradições diversas ─────────────
sym("olho-providencia", "Olho da Providência",
    path("M32 10 L51 43 L13 43 Z") + path("M21 32 Q32 23 43 32 Q32 41 21 32 Z") + circle(32, 32, 4.4) + circle(32, 32, 1.7, True) +
    "".join(line(*polar(32, 31, 25.5, a), *polar(32, 31, 30, a)) for a in range(0, 360, 20)))
sym("ankh", "Ankh", path("M32 30 C21 22 21 6 32 6 C43 6 43 22 32 30 Z") + line(15, 30, 49, 30) + line(32, 30, 32, 58))
sym("olho-horus", "Olho de Hórus (udjat)",
    path("M11 31 Q29 18 47 29 Q29 39 11 31 Z") + circle(29, 29.5, 4.8, True) +
    path("M10 19 Q29 9 53 17") + line(47, 29, 57, 29) + path("M24 34.5 L22 54") +
    path("M33 34.5 C39 45 47 51 52 49 C56 47 54 41 50 43 C47 44 48 48 51 47"))
sym("triplice-lua", "Tríplice Lua ☽○☾",
    path("M10 18 A15 15 0 0 1 10 46 A22 22 0 0 0 10 18 Z") + circle(32, 32, 11) +
    path("M54 18 A15 15 0 0 0 54 46 A22 22 0 0 1 54 18 Z"))
sym("monada", "Mônada Hieroglífica (John Dee, 1564)",
    path("M20 8 A12 12 0 0 0 44 8 A16 16 0 0 1 20 8 Z") + circle(32, 29, 9) + circle(32, 29, 1.8, True) +
    line(32, 38, 32, 54) + line(23, 45, 41, 45) + path("M32 54 A6 6 0 0 0 20 54") + path("M32 54 A6 6 0 0 1 44 54"))


def _kamea():
    # Quadrado mágico de Saturno (3x3, soma 15), como em Agrippa, livro II, cap. 22
    grid = [[4, 9, 2], [3, 5, 7], [8, 1, 6]]
    o = f'<rect x="11" y="11" width="42" height="42"/>' + line(25, 11, 25, 53) + line(39, 11, 39, 53) + line(11, 25, 53, 25) + line(11, 39, 53, 39)
    where = {}
    for r in range(3):
        for c in range(3):
            n = grid[r][c]
            where[n] = (18 + c * 14, 18 + r * 14)
            o += f'<text x="{11 + c * 14 + 3.4}" y="{11 + r * 14 + 6.2}" font-size="5" text-anchor="middle" fill="currentColor" stroke="none" font-family="Georgia,serif">{n}</text>'
    seq = [where[n] for n in range(1, 10)]
    o += circle(*seq[0], 1.6) + path(poly(seq, close=False), ' fill="none" stroke-opacity=".6"')
    return o


sym("kamea-saturno", "Kamea de Saturno (selo planetário)", _kamea())


def _rosa():
    pts = []
    for i in range(121):
        t = i / 120 * 2 * math.pi
        r = 6.4 + 1.8 * math.cos(5 * t)
        pts.append((32 + r * math.sin(t), 22 - r * math.cos(t)))
    return path(poly(pts)) + circle(32, 22, 3) + circle(32, 22, 1, True)


sym("rosa-cruz", "Rosa-Cruz",
    line(32, 4, 32, 13.8) + line(32, 30.2, 32, 60) + line(12, 22, 23.8, 22) + line(40.2, 22, 52, 22) + _rosa())
sym("compasso-esquadro", "Compasso e esquadro",
    path("M9 35 L32 58 L55 35 L50 35 L32 53 L14 35 Z") + circle(32, 9, 2.6) +
    path("M30.6 11.2 L15 45 L17.6 46 L31.4 14.5") + path("M33.4 11.2 L49 45 L46.4 46 L32.6 14.5"))

# ───────────── Tarô: os quatro naipes ─────────────
sym("copas", "Copas", path("M17 11 L47 11 C47 25 41 31 32 31 C23 31 17 25 17 11 Z") + line(32, 31, 32, 45) +
    circle(32, 38, 2.4) + path("M21 53 C25 46 39 46 43 53 Z"))
sym("espadas", "Espadas", path("M32 5 L35.5 11 L35.5 41 L28.5 41 L28.5 11 Z") +
    path("M19 41 C19 38 22 37 24 39 L40 39 C42 37 45 38 45 41 C45 44 42 45 40 43 L24 43 C22 45 19 44 19 41 Z") +
    line(32, 43, 32, 54) + circle(32, 56.5, 2.5))
sym("paus", "Paus", path("M28.5 57 L30 7 L35 7 L36.5 57 Z") + line(30, 18, 25, 15) + line(35, 26, 40, 23) +
    line(29.5, 35, 24.5, 32) + line(36, 44, 41, 41))
sym("ouros", "Ouros", circle(32, 32, 23) + circle(32, 32, 18) +
    "".join(path(f"M32 32 Q38 24 32 16 Q26 24 32 32 Z", f' transform="rotate({a} 32 32)"') for a in (0, 90, 180, 270)) +
    circle(32, 32, 1.6, True))

# ───────────── Fases da lua ─────────────
def _fase(cx, cy, r, k):
    """k = 0..7: nova, crescente, quarto crescente, gibosa crescente, cheia, gibosa minguante, quarto minguante, minguante."""
    o = circle(cx, cy, r)
    T, B = f"{f(cx)} {f(cy - r)}", f"{f(cx)} {f(cy + r)}"
    lit = {
        1: f"M{T} A{r} {r} 0 0 1 {B} A{f(r * .55)} {r} 0 0 0 {T} Z",
        2: f"M{T} A{r} {r} 0 0 1 {B} Z",
        3: f"M{T} A{r} {r} 0 0 1 {B} A{f(r * .55)} {r} 0 0 1 {T} Z",
        5: f"M{T} A{r} {r} 0 0 0 {B} A{f(r * .55)} {r} 0 0 0 {T} Z",
        6: f"M{T} A{r} {r} 0 0 0 {B} Z",
        7: f"M{T} A{r} {r} 0 0 0 {B} A{f(r * .55)} {r} 0 0 1 {T} Z",
    }
    if k == 4:
        o += circle(cx, cy, r - 2.5, True)
    elif k in lit:
        o += path(lit[k], ' fill="currentColor" fill-opacity=".85" stroke="none"')
    return o


sym("fases-lua", "Fases da lua", "".join(_fase(16 + k * 32, 16, 11, k) for k in range(8)), 256, 32)

# ───────────── Composições circulares ─────────────
def _zodiaco():
    o = circle(32, 32, 30) + circle(32, 32, 21) + circle(32, 32, 9)
    for k in range(12):
        o += line(*polar(32, 32, 21, k * 30), *polar(32, 32, 30, k * 30))
        # sentido anti-horário, Áries no leste (à esquerda), como nos mapas tradicionais
        x, y = polar(32, 32, 25.5, 270 - k * 30 - 15)
        o += place(SIGNOS[k], x - 3.6, y - 3.6, 7.2)
    o += place("sol", 26, 26, 12)
    return o


sym("zodiaco", "Zodíaco circular", _zodiaco())
sym("heptagrama", "Heptagrama dos sete planetas", _heptagrama())

# ═════════════ Ampliação do simbolário (lote "simbolos") ═════════════
# Só acrescenta: nada acima foi alterado, e cada desenho abaixo tem base histórica
# documentada (a descrição de cada um está em conteudo/simbolos.js).


def _g(markup, x, y=0, s=1):
    """Desloca (e escala) um trecho de desenho que não é um símbolo registrado."""
    return f'<g transform="translate({f(x)} {f(y)}){"" if s == 1 else f" scale({f(s)})"}">{markup}</g>'


def _linha(pts):
    return path(poly(pts, close=False), ' fill="none"')


# ───────────── Cruzes e monogramas ─────────────
sym("chi-rho", "Chi-Rho ☧ (Constantino, 312)",
    line(32, 8, 32, 58) + path("M32 8 L38.5 8 C46.5 8 46.5 24 38.5 24 L32 24", ' fill="none"') +
    line(18, 21, 46, 47) + line(46, 21, 18, 47))
sym("ichthys", "Ichthys, o peixe",
    path("M8 21 Q32 54 56 32", ' fill="none"') + path("M8 43 Q32 10 56 32", ' fill="none"') + circle(46, 30, 1.2, True))
sym("cruz-templaria", "Cruz pátea (Templo)",
    path("M28.5 28.5 L22 7 L42 7 L35.5 28.5 L57 22 L57 42 L35.5 35.5 L42 57 L22 57 L28.5 35.5 L7 42 L7 22 Z"))
sym("cruz-patriarcal", "Cruz patriarcal (de dupla trave)",
    line(32, 5, 32, 59) + line(23, 16, 41, 16) + line(15, 28, 49, 28))


def _cruz_celta():
    cx, cy, a = 32, 23, 4   # centro e meia-largura dos braços
    o = path(f"M28 3 L36 3 L36 {cy - a} L55 {cy - a} L55 {cy + a} L36 {cy + a} L36 56 L40 61 L24 61 L28 56 "
             f"L28 {cy + a} L9 {cy + a} L9 {cy - a} L28 {cy - a} Z")
    for r in (12, 15.5):
        k = math.sqrt(r * r - a * a)
        for sx, sy in ((1, -1), (1, 1), (-1, 1), (-1, -1)):
            # arco de anel entre o braço vertical e o horizontal de cada quadrante
            p1 = (cx + sx * a, cy + sy * k)
            p2 = (cx + sx * k, cy + sy * a)
            sweep = 1 if sx * sy < 0 else 0
            o += path(f"M{f(p1[0])} {f(p1[1])} A{f(r)} {f(r)} 0 0 {sweep} {f(p2[0])} {f(p2[1])}", ' fill="none"')
    return o


sym("cruz-celta", "Cruz anelada (cruz celta)", _cruz_celta())

# ───────────── Entrelaces ─────────────
def _triquetra():
    c = (32, 35)
    d = 12.5                    # raio do triângulo dos centros; pontas a 2d do centro
    r = d * math.sqrt(3)
    o = ""
    for k in range(3):
        tip = polar(*c, 2 * d, k * 120)
        far = polar(*c, d, k * 120 + 180)   # centro do terceiro círculo = ponta interna da vesica
        o += path(f"M{f(tip[0])} {f(tip[1])} A{f(r)} {f(r)} 0 0 1 {f(far[0])} {f(far[1])} "
                  f"A{f(r)} {f(r)} 0 0 1 {f(tip[0])} {f(tip[1])} Z")
    return o + circle(*c, 2 * d - 6.5)


sym("triquetra", "Triquetra", _triquetra())


def _no_salomao():
    """Duas alças fechadas e entrelaçadas (por cima, por baixo), desenhadas como faixas."""
    hw = 2.6  # meia-largura da faixa

    def contorno(vertical, off):
        # estádio: lados retos de 18 a 46, extremidades semicirculares de raio 10 (+off)
        rr = 10 + off
        loc = []
        for i in range(0, 181, 4):                       # semicírculo de baixo
            t = math.radians(i)
            loc.append((rr * math.cos(t), 14 + rr * math.sin(t)))
        loc += [(-rr, 14 - k) for k in range(1, 28)]     # lado reto esquerdo, subindo
        for i in range(180, 361, 4):                     # semicírculo de cima
            t = math.radians(i)
            loc.append((rr * math.cos(t), -14 + rr * math.sin(t)))
        loc += [(rr, -14 + k) for k in range(1, 29)]     # lado reto direito, descendo (fecha)
        return [(32 + x, 32 + y) if vertical else (32 + y, 32 + x) for x, y in loc]

    over = {"v": [(22, 22), (42, 42)], "h": [(42, 22), (22, 42)]}  # onde cada alça passa por cima
    o = ""
    for key, vertical in (("v", True), ("h", False)):
        corta = over["h" if key == "v" else "v"]  # passa por baixo onde a outra passa por cima
        for off in (-hw, hw):
            seg, segs = [], []
            for x, y in contorno(vertical, off):
                dentro = any(abs(x - cx) < hw + 1.6 and abs(y - cy) < hw + 1.6 for cx, cy in corta)
                if dentro:
                    if len(seg) > 1:
                        segs.append(seg)
                    seg = []
                else:
                    seg.append((x, y))
            if len(seg) > 1:
                segs.append(seg)
            if len(segs) > 1 and segs[0][0] == segs[-1][-1]:
                segs[0] = segs.pop() + segs[0][1:]
            o += "".join(_linha(s) for s in segs)
    return o


sym("no-de-salomao", "Nó de Salomão", _no_salomao())


def _triskele():
    o = ""
    for k in range(3):
        ck = polar(32, 32, 13.5, k * 120)
        base = math.atan2(32 - ck[1], 32 - ck[0])   # direção do centro da figura
        pts = [(32, 32)]
        n = 90
        for i in range(n + 1):
            t = i / n
            r = 11.5 * (1 - 0.88 * t)
            a = base + 0.35 + t * 2 * math.pi * 1.6
            pts.append((ck[0] + r * math.cos(a), ck[1] + r * math.sin(a)))
        o += _linha(pts)
    return o + circle(32, 32, 1.6, True)


sym("triskele", "Tríplice espiral (triskele)", _triskele())

# ───────────── Estrelas e figuras geométricas ─────────────
sym("pentaculo", "Pentáculo (pentagrama no círculo)",
    star(32, 32, 24.5, 5, 2) + circle(32, 32, 24.5) + circle(32, 32, 28.5))


def _unicursal():
    P = [polar(32, 32, 26, k * 60) for k in range(6)]  # topo, sup. dir., inf. dir., base, inf. esq., sup. esq.
    return path(poly([P[0], P[2], P[5], P[3], P[1], P[4]]))


sym("hexagrama-unicursal", "Hexagrama unicursal", _unicursal())


def _eneagrama():
    P = {k: polar(32, 32, 25, (k % 9) * 40) for k in range(1, 10)}
    return (circle(32, 32, 25) + path(poly([P[3], P[6], P[9]])) +
            path(poly([P[1], P[4], P[2], P[8], P[5], P[7]])) +
            "".join(circle(*P[k], 1.5, True) for k in P))


sym("eneagrama", "Eneagrama (Gurdjieff)", _eneagrama())
sym("triplice-recinto", "Tríplice recinto",
    "".join(f'<rect x="{32 - s}" y="{32 - s}" width="{2 * s}" height="{2 * s}"/>' for s in (25, 16.5, 8)) +
    line(32, 7, 32, 24) + line(32, 40, 32, 57) + line(7, 32, 24, 32) + line(40, 32, 57, 32))


def _labirinto():
    """Labirinto clássico de sete voltas (moedas de Cnossos), traçado a partir da "semente":
    cruz, quatro ângulos e quatro pontos. Cada ponta livre à esquerda se liga, por cima, à
    ponta livre seguinte à direita; a k-ésima ligação é um arco de raio (k + 1/2) em torno
    do ponto logo acima da semente, e a última deixa a entrada embaixo."""
    u = 25 / 7.5
    cx, cy = 32, 30
    X = lambda x: cx + (x - 0.5) * u
    Y = lambda y: cy - (y - 2) * u          # semente em coordenadas com y para cima
    esq = [(0, 2), (-1, 2), (-2, 2), (-2, 1), (-2, 0), (-2, -1), (-2, -2), (-1, -2)]
    dir_ = [(1, 2), (2, 2), (2, 1), (2, 0), (2, -1), (2, -2), (1, -2), (0, -2)]
    o = line(X(0), Y(2), X(0), Y(-2)) + line(X(-2), Y(0), X(2), Y(0))
    for sx in (1, -1):
        for sy in (1, -1):
            o += _linha([(X(sx), Y(2 * sy)), (X(sx), Y(sy)), (X(2 * sx), Y(sy))])
    for k, (pe, pd) in enumerate(zip(esq, dir_)):
        R = (k + 0.5) * u

        def entrada(pt):
            x, y = pt
            px, py = X(x), Y(y)
            if y == 2:                       # sai para cima
                return (px, cy - math.sqrt(max(R * R - (px - cx) ** 2, 0)))
            if x in (-2, 2):                 # sai para o lado
                return (cx + x / 2 * math.sqrt(R * R - (py - cy) ** 2), py)
            return (px, cy + math.sqrt(R * R - (px - cx) ** 2))   # sai para baixo

        a, b = entrada(pe), entrada(pd)
        ang = lambda q: math.degrees(math.atan2(q[0] - cx, cy - q[1])) % 360
        varre = (ang(b) - ang(a)) % 360
        o += path(f"M{f(X(pe[0]))} {f(Y(pe[1]))} L{f(a[0])} {f(a[1])} "
                  f"A{f(R)} {f(R)} 0 {1 if varre > 180 else 0} 1 {f(b[0])} {f(b[1])} L{f(X(pd[0]))} {f(Y(pd[1]))}",
                  ' fill="none"')
    return o


sym("labirinto", "Labirinto clássico de sete voltas", _labirinto())

# ───────────── Quadrados mágicos de Agrippa (De occulta philosophia, II, 22) ─────────────
def _kamea_n(grid):
    n = len(grid)
    x0, L = 11, 42
    c = L / n
    fs = {4: 4.2, 5: 3.4}[n]
    o = f'<rect x="{x0}" y="{x0}" width="{L}" height="{L}"/>'
    for k in range(1, n):
        o += line(x0 + k * c, x0, x0 + k * c, x0 + L) + line(x0, x0 + k * c, x0 + L, x0 + k * c)
    where = {}
    for r in range(n):
        for col in range(n):
            v = grid[r][col]
            where[v] = (x0 + (col + .5) * c, x0 + (r + .5) * c)
            o += (f'<text x="{f(x0 + col * c + c * .27)}" y="{f(x0 + r * c + c * .42)}" font-size="{fs}" '
                  f'text-anchor="middle" fill="currentColor" stroke="none" font-family="Georgia,serif">{v}</text>')
    seq = [where[v] for v in range(1, n * n + 1)]
    o += circle(*seq[0], 1.4) + path(poly(seq, close=False), ' fill="none" stroke-opacity=".6"')
    return o


sym("kamea-jupiter", "Quadrado mágico de Júpiter (4 × 4, soma 34)",
    _kamea_n([[4, 14, 15, 1], [9, 7, 6, 12], [5, 11, 10, 8], [16, 2, 3, 13]]))
sym("kamea-marte", "Quadrado mágico de Marte (5 × 5, soma 65)",
    _kamea_n([[11, 24, 7, 20, 3], [4, 12, 25, 8, 16], [17, 5, 13, 21, 9], [10, 18, 1, 14, 22], [23, 6, 19, 2, 15]]))

# ───────────── O Tetragrama ─────────────
_HE = path("M13 13 L46 13 C49 13 50 15 50 18 L50 51") + line(20, 24, 20, 51)
_VAV = path("M26 13 L34 13 C37 13 38 15 38 18 L38 51")
_YOD = path("M26 13 L34 13 C37 13 38 15 38 18 L38 23 C38 27 35 29 31 30")
# lido da direita para a esquerda: Yod, He, Vav, He
sym("tetragrammaton", "Tetragrama יהוה (YHWH)",
    _g(_HE, 0) + _g(_VAV, 34) + _g(_HE, 70) + _g(_YOD, 104), 154, 64)

# ───────────── Alquimia: sinais e aparelhos ─────────────
sym("antimonio", "Antimônio ♁", circle(32, 40, 13) + line(32, 27, 32, 7) + line(23, 16, 41, 16))
sym("alambique", "Alambique",
    path("M12 44 C12 52 17 57 24 57 C31 57 36 52 36 44 C36 38 31 35 30 31 L30 27 L18 27 L18 31 C17 35 12 38 12 44 Z") +
    path("M16 27 C16 15 32 15 32 27 Z") + line(31, 21, 50, 40) + line(32, 24.5, 49.5, 42) +
    path("M46 41 C44 44 43 47 43 50 C43 55 46 58 51 58 C56 58 59 55 59 50 C59 46 57 43 53 41", ' fill="none"') +
    path("M19 47 C21 45 23 49 25 47 C27 45 29 49 31 47", ' fill="none" stroke-opacity=".6"'))
sym("pelicano", "Pelicano (vaso de circulação)",
    circle(32, 45, 12) + line(29.5, 33.3, 29.5, 17) + line(34.5, 33.3, 34.5, 17) +
    path("M29.5 17 C29.5 9 34.5 9 34.5 17", ' fill="none"') +
    path("M30 12.5 C16 10 9 26 21.5 39.5", ' fill="none"') + path("M34 12.5 C48 10 55 26 42.5 39.5", ' fill="none"'))
sym("atanor", "Atanor (forno filosofal)",
    path("M19 58 L19 25 C19 12 45 12 45 25 L45 58 Z") + line(15, 58, 49, 58) + line(19, 25, 45, 25) +
    path("M26 58 L26 50 C26 45 38 45 38 50 L38 58", ' fill="none"') +
    path("M32 57 C29 55 30 52 32 49.5 C34 52 35 55 32 57 Z") +
    '<ellipse cx="32" cy="36" rx="4.5" ry="6"/>' + line(32, 14.5, 32, 7) + circle(32, 5.5, 1.5))

# ───────────── China: Taiji e trigramas ─────────────
sym("taijitu", "Taijitu ☯ (yin e yang)",
    circle(32, 32, 24) +
    path("M32 8 A24 24 0 0 0 32 56 A12 12 0 0 0 32 32 A12 12 0 0 1 32 8 Z "
         "M35 44 A3 3 0 1 0 29 44 A3 3 0 1 0 35 44 Z",
         ' fill="currentColor" fill-opacity=".85" fill-rule="evenodd"') +
    circle(32, 20, 3, True))


def _bagua():
    # Ordem do "Céu anterior" atribuída a Fu Xi (Shao Yong, séc. XI); o sul (Qian) no alto,
    # a linha de baixo de cada trigrama voltada para o centro. 1 = yang (inteira), 0 = yin (partida).
    T = [(0, "111"), (45, "011"), (90, "010"), (135, "001"), (180, "000"), (225, "100"), (270, "101"), (315, "110")]
    o = place("taijitu", 21, 21, 22)
    for ang, bits in T:
        for k, b in enumerate(bits):
            r = 17 + k * 4.4
            hl = r * 0.3
            cx, cy = polar(32, 32, r, ang)
            tx, ty = math.cos(math.radians(ang)), math.sin(math.radians(ang))  # tangente
            if b == "1":
                o += line(cx - tx * hl, cy - ty * hl, cx + tx * hl, cy + ty * hl)
            else:
                g = 1.5
                o += line(cx - tx * hl, cy - ty * hl, cx - tx * g, cy - ty * g)
                o += line(cx + tx * g, cy + ty * g, cx + tx * hl, cy + ty * hl)
    return o


sym("bagua", "Os oito trigramas (bagua)", _bagua())

# ───────────── Saída ─────────────
TAGS = re.compile(r"<(path|circle|line|rect|ellipse|polygon|polyline)\b")


def finish(m):
    return TAGS.sub(lambda mo: f'<{mo.group(1)} vector-effect="non-scaling-stroke"', m)


def main():
    out = os.path.join(AQUI, "svg")
    os.makedirs(out, exist_ok=True)
    for id_, (nome, w, h, m) in SIMBOLOS.items():
        svg = (f'<?xml version="1.0" encoding="UTF-8"?>\n<!-- {nome} · Templo Esotérico -->\n'
               f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w * 2}" height="{h * 2}" '
               f'color="#b8892a" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" '
               f'stroke-linejoin="round">{finish(m)}</svg>\n')
        with open(os.path.join(out, id_ + ".svg"), "w", encoding="utf-8", newline="\n") as fh:
            fh.write(svg)
    data = {id_: [nome, w, h, finish(m)] for id_, (nome, w, h, m) in SIMBOLOS.items()}
    js = JS_TEMPLATE.replace("__DATA__", json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    with open(os.path.join(AQUI, "simbolos.js"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write(js)
    print(f"{len(SIMBOLOS)} símbolos gerados.")


JS_TEMPLATE = """/* Biblioteca de símbolos do Templo Esotérico. ARQUIVO GERADO por simbolos/gerar.py: edite lá.
   Injeta um sprite SVG oculto no início do <body> e expõe window.SIMBOLOS:
     SIMBOLOS.lista            { id: [nome, largura, altura, markup] }
     SIMBOLOS.svg(id, classe)  <svg> decorativo (aria-hidden) que usa o símbolo
   Todos os símbolos são decorativos: o sprite e cada uso ficam ocultos para leitores de tela. */
(function () {
  var L = __DATA__;
  var defs = '';
  for (var id in L) defs += '<symbol id="s-' + id + '" viewBox="0 0 ' + L[id][1] + ' ' + L[id][2] + '">' + L[id][3] + '</symbol>';
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">' + defs + '</svg>';
  function inject() { document.body.insertAdjacentHTML('afterbegin', sprite); }
  if (document.body) inject(); else document.addEventListener('DOMContentLoaded', inject);
  window.SIMBOLOS = {
    lista: L,
    svg: function (id, cls) {
      var s = L[id]; if (!s) return '';
      return '<svg class="sym' + (cls ? ' ' + cls : '') + '" viewBox="0 0 ' + s[1] + ' ' + s[2] + '" aria-hidden="true" focusable="false"><use href="#s-' + id + '"/></svg>';
    }
  };
})();
"""

if __name__ == "__main__":
    main()
