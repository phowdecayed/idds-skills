#!/usr/bin/env python3
"""Flag IDDS mistakes that fail silently: classes that generate no CSS, imports and
props that do not exist, and px values written where Tailwind units are expected.

Usage: python3 check_idds.py <file-or-dir> [...]
Exit code 1 when there is at least one error. Warnings do not fail the run.
It is a regex linter, not a compiler: still run tsc/vue-tsc and look at the page.
"""
import json
import pathlib
import re
import sys

EXPORTS = json.loads((pathlib.Path(__file__).parent / "idds_exports.json").read_text())
SUFFIXES = {".js", ".jsx", ".ts", ".tsx", ".vue", ".svelte", ".html", ".css"}
SKIP_DIRS = {"node_modules", "dist", "build", ".git", ".nuxt", ".next", ".svelte-kit"}

COLOR = r"(?:bg|text|border(?:-[trblxy])?|ring|outline|fill|stroke|from|via|to|divide)"
SPACE = r"(?:p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)"
B, E = r"(?<![\w-])", r"(?![\w-])"
# Anything inside one JSX/Vue opening tag, including `=>` and `>` inside braces or quotes.
ATTRS = r"""(?:[^<>{}"']|"[^"]*"|'[^']*'|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\})*?"""
VALUE = r"""=\{?\s*["'`]"""

# (level, regex, message)
RULES = [
    ("error", B + COLOR + r"-surface-[\w-]+",
     "no 'surface' tokens: use background-primary|secondary|tertiary"),
    ("error", B + COLOR + r"-(?:success|error|info|warning|positive|negative|guide|primary)-(?:subtle|primary-subtle)" + E,
     "no '-subtle' tokens: use the 50/100 shade, e.g. bg-positive-50"),
    ("error", B + COLOR + r"-(?:success|error|info|danger)-\d+" + E,
     "status scales are guide / positive / warning / negative"),
    ("error", B + r"(?:text|bg)-(?:success|warning|error)-primary" + E,
     "not a token: use text-content-positive|negative or warning-600"),
    ("error", B + r"text-content-disabled" + E, "not a token"),
    ("error", B + SPACE + r"-(?:24|40|48|56|64|80|128)" + E,
     "Tailwind unit = 4px, so this is 96px or more. IDDS 24px is '6'"),
    ("warn", B + SPACE + r"-(?:1\.5|2\.5|3\.5|5|7|9|11)" + E,
     "not on the IDDS spacing scale (2,4,8,12,16,24,32,40,48,56,64,80,128px)"),
    ("warn", B + SPACE + r"-\[[^\]]+\]", "arbitrary spacing"),
    ("warn", COLOR + r"-\[#[0-9a-fA-F]{3,8}\]", "hard-coded color: use a token"),
    ("warn", B + r"text-content-tertiary" + E, "2.5:1 on white: decoration only, not text"),
    ("warn", B + r"(?<!dark:)text-(?:content-positive|content-negative|warning-500)" + E,
     "below 4.5:1 on white in light mode: use positive-600 / negative-600 / warning-600 for small text"),
    ("warn", B + r"bg-(?:gradient-to|linear-to)-\w+", "gradient: IDDS forbids it on text, and it rarely belongs in gov UI"),
    ("error", r"<Button\b" + ATTRS + r"\bhierarchy" + VALUE + r"(?:danger|error|destructive)\b",
     "Button has no danger hierarchy: confirm with useConfirmation"),
    ("error", r"<Button\b" + ATTRS + r"\s:?variant=", "Button uses 'hierarchy', not 'variant'"),
    ("error", r"<Badge\b" + ATTRS + r"\s:?(?:text|tone)=", "Badge text is children; color is 'variant'"),
    ("error", r"<Badge\b" + ATTRS + r"\bvariant" + VALUE + r"(?:danger|positive|negative)\b",
     "Badge variants: brand|info|warning|success|error|neutral"),
    ("error", r"<Alert\b" + ATTRS + r"\bvariant" + VALUE + r"(?:error|danger|warning)\b",
     "Alert variants: neutral|info|success|caution|critical"),
    ("warn", B + SPACE + r"-(?:12|16|20|32)" + E,
     "= 48/64/80/128px. Intended? If you meant that many px, divide by 4"),
    ("error", r"<(?:Tabs|TabsList|TabsTrigger|DropdownItem|TextInput|Select)\b",
     "not an IDDS component: TabHorizontal, BasicDropdown, TextField, SelectDropdown"),
    ("warn", r"""\b(?:color|background(?:Color|-color)?|borderColor|border-color)\s*:\s*['"]?#[0-9a-fA-F]{3,8}\b""",
     "hard-coded color in a style: use a token"),
    ("error", r"<Badge\b" + ATTRS + r"/>", "Badge without children has no readable status"),
    ("warn", r"<input\b(?!" + ATTRS + r"(?:\bid=|aria-label|type=[\"'](?:hidden|submit|button)))" + ATTRS + r"/?>",
     "raw input without id or aria-label: check that it has a label"),
    ("error", r"cdn\.tailwindcss\.com",
     "Tailwind v3 CDN knows no IDDS tokens"),
]
IMPORT = re.compile(r"import\s+(?:type\s+)?\{([^}]*)\}\s*from\s*['\"]@idds/(react|vue)['\"]", re.DOTALL)


def check(path):
    text = path.read_text(errors="ignore")
    found = []
    line = lambda pos: text.count("\n", 0, pos) + 1
    for level, pattern, message in RULES:
        if "hard-coded color" in message and path.suffix == ".css":
            continue
        for m in re.finditer(pattern, text):
            found.append((line(m.start()), level, m.group(0)[:60], message))
    for m in IMPORT.finditer(text):
        package = m.group(2)
        for name in m.group(1).split(","):
            name = name.strip()
            if not name or name.startswith("type "):
                continue
            name = name.split(" as ")[0].strip()
            # Type-only names (XxxProps) are not runtime exports.
            if name not in EXPORTS[package] and not name.endswith(("Props", "Options")):
                found.append((line(m.start()), "error", name, f"not exported by @idds/{package}"))
    return found


def main(args):
    if not args:
        print(__doc__)
        return 2
    files = []
    for arg in map(pathlib.Path, args):
        if arg.is_dir():
            files += [p for p in sorted(arg.rglob("*"))
                      if p.suffix in SUFFIXES and not SKIP_DIRS & set(p.relative_to(arg).parts)]
        elif arg.is_file():
            files.append(arg)
        else:
            print(f"not found: {arg}")
            return 2
    errors = warnings = 0
    for path in files:
        for number, level, hit, message in sorted(check(path)):
            print(f"{path}:{number}: {level}: {hit!r} - {message}")
            errors += level == "error"
            warnings += level == "warn"
    print(f"{len(files)} file(s): {errors} error(s), {warnings} warning(s)")
    print("Clean does not mean IDDS compliant: check each page part against workflows/build.md.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
