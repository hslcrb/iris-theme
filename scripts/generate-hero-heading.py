#!/usr/bin/env python3
"""Outline the existing Manrope identity. Requires fonttools[woff], uharfbuzz.

Usage: python scripts/generate-hero-heading.py
The source digest is pinned so a later font download cannot silently change the art.
"""

import argparse
import hashlib
import io
import json
from pathlib import Path
from xml.sax.saxutils import escape

import uharfbuzz as hb
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


SOURCE_SHA256 = "8bd97e6bbbc1f602a8f791530eed1064c9a357d5731bbc76e3fc587fb068728f"
LINES = (
    ("headline-pretitle", "A new-generation", 500, 42, -1.4),
    ("headline-title", "AI native.", 600, 94, -5.2),
)


def number(value):
    return f"{value:.4f}".rstrip("0").rstrip(".") or "0"


def outline(source, name, text, weight, size, tracking, destination):
    font = instantiateVariableFont(TTFont(source), {"wght": weight}, inplace=True)
    font.flavor = None
    data = io.BytesIO()
    font.save(data)
    upem = font["head"].unitsPerEm
    face = hb.Face(data.getvalue())
    shaper = hb.Font(face)
    shaper.scale = (upem, upem)
    hb.ot_font_set_funcs(shaper)
    buffer = hb.Buffer()
    buffer.add_str(text)
    buffer.direction, buffer.script, buffer.language = "ltr", "Latn", "en"
    hb.shape(shaper, buffer, {"kern": True, "liga": True})
    glyphs = font.getGlyphSet()
    names = font.getGlyphOrder()
    paths, bounds = SVGPathPen(glyphs, ntos=number), BoundsPen(glyphs)
    x = 0
    tracking_units = tracking * upem / size
    for info, position in zip(buffer.glyph_infos, buffer.glyph_positions):
        transform = (1, 0, 0, -1, x + position.x_offset, -position.y_offset)
        glyph = glyphs[names[info.codepoint]]
        glyph.draw(TransformPen(paths, transform))
        glyph.draw(TransformPen(bounds, transform))
        x += position.x_advance + tracking_units
    left, top, right, bottom = bounds.bounds
    width, height = right - left, bottom - top
    view_box = " ".join(number(value) for value in (left, top, width, height))
    svg = (
        '<svg xmlns="http://www.w3.org/2000/svg" '
        f'viewBox="{view_box}" width="{number(width)}" height="{number(height)}">\n'
        f'  <title>{escape(text)}</title>\n'
        f'  <!-- Manrope 4.505, weight {weight}; source SHA-256 {SOURCE_SHA256} -->\n'
        f'  <path fill="#f8f8f5" d="{paths.getCommands()}"/>\n'
        '</svg>\n'
    )
    destination.mkdir(parents=True, exist_ok=True)
    (destination / f"{name}.svg").write_text(svg)
    ascent, descent = font["hhea"].ascent, font["hhea"].descent
    baseline = (1.08 * upem - (ascent - descent)) / 2 + ascent
    return {
        "asset": name, "text": text, "weight": weight,
        "lineWidthEm": round(x / upem, 6),
        "inkLeftEm": round(left / upem, 6),
        "inkTopEm": round((baseline + top) / upem, 6),
        "inkWidthEm": round(width / upem, 6),
        "inkHeightEm": round(height / upem, 6),
        "intrinsicWidth": round(width), "intrinsicHeight": round(height),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("font", type=Path, nargs="?", default=Path(__file__).resolve().parent / "assets/manrope/Manrope-Latin-4.505.woff2")
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1] / "public/images/third-portfolio")
    args = parser.parse_args()
    if hashlib.sha256(args.font.read_bytes()).hexdigest() != SOURCE_SHA256:
        parser.error("Font digest differs from the reviewed Manrope Latin source")
    print(json.dumps([outline(args.font, *line, args.output) for line in LINES], indent=2))


if __name__ == "__main__":
    main()
