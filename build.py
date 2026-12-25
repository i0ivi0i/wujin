#!/usr/bin/env python3
"""Build 《无尽公路》 for a browser or the Douyin mobile host."""

import argparse
import json
from pathlib import Path
import re
import shutil


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "src"
DOUYIN = ROOT / "platform" / "douyin"
HTML_JSON_SLOT = re.compile(r'"\{\{(ASSET_DATA):(quick|sprites|railArt)\}\}"')
SCRIPT_JSON_SLOT = re.compile(r'/\*\{\{(CANVAS_(?:DATA|STRING)):(quick|sprites|railArt)\}\}\*/ (?:""|\{\})')


def read(path):
    return path.read_text(encoding="utf-8")


def scripts(directory):
    return "\n".join(read(path) for path in sorted(directory.glob("[0-9][0-9]-*.js")))


def scoped_scripts(directory):
    return '"use strict";\n(() => {\n' + scripts(directory).rstrip("\n") + "\n})();\n\n"


def game_script():
    data = {name: read(SOURCE / "data" / f"{name}.json") for name in ("quick", "sprites", "railArt")}

    def asset_json(match):
        asset = data[match[2]]
        return json.dumps(asset, ensure_ascii=False) if match[1] == "CANVAS_STRING" else asset

    gpu = "var __gpuMain = (__host) => {\n" + scoped_scripts(SOURCE / "gpu") + "\n};\n"
    renderer = gpu + read(SOURCE / "gpu" / "renderer-host.js")
    main = scoped_scripts(SOURCE / "main")
    for slot, code in (("/*{{SHARED_CODE}}*/", scripts(SOURCE / "shared")), ("/*{{RENDERER_HOST}}*/", renderer)):
        if main.count(slot) != 1:
            raise ValueError(f"The game script must have exactly one {slot}")
        main = main.replace(slot, code)
    return SCRIPT_JSON_SLOT.sub(asset_json, main), asset_json


def site_html(main, asset_json, mobile):
    html = read(SOURCE / "template.html")
    replacements = {
        "/*{{STYLE}}*/": read(SOURCE / "style.css"),
        "{{GAME_VERSION}}": read(ROOT / "VERSION").strip(),
        "/*{{MAIN_JS}}*/": main,
        "{{HOST_SDK}}": '<script src="douyin-interact-bridge-sdk.js"></script>' if mobile else '<script src="browser.js"></script>',
        "{{HOST_ENTRY}}": '<script type="module" src="main.js"></script>' if mobile else "",
    }
    for slot, content in replacements.items():
        if html.count(slot) != 1:
            raise ValueError(f"Expected exactly one {slot} in src/template.html")
        html = html.replace(slot, content)
    return HTML_JSON_SLOT.sub(asset_json, html)


def build(target, output_root, main, asset_json):
    mobile = target == "douyin"
    dist = output_root / ("dist-douyin" if mobile else "dist")
    html = site_html(main, asset_json, mobile)
    if dist.exists():
        shutil.rmtree(dist)
    dist.mkdir(parents=True)

    (dist / "index.html").write_text(html, encoding="utf-8", newline="\n")
    for name in ("overlay.js", "ui-canvas.js"):
        shutil.copy2(SOURCE / "ui" / name, dist / name)
    for name in ("assets", "audio", "vendor"):
        shutil.copytree(DOUYIN / name, dist / name)
    if mobile:
        for name in ("cover.jpg", "douyin-interact-bridge-sdk.js", "main.js", "openplay.json"):
            shutil.copy2(DOUYIN / name, dist / name)
        shutil.copytree(DOUYIN / "scenes", dist / "scenes")
    else:
        shutil.copy2(ROOT / "platform" / "browser.js", dist / "browser.js")
    print(f"built {dist / 'index.html'}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("target", nargs="?", choices=("web", "douyin", "all"), default="web")
    parser.add_argument("--output-root", type=Path, default=ROOT)
    args = parser.parse_args()

    game, asset_json = game_script()
    targets = ("web", "douyin") if args.target == "all" else (args.target,)
    for target in targets:
        build(target, args.output_root, game, asset_json)


if __name__ == "__main__":
    main()
