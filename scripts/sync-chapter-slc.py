"""Import the public-facing fields from the NeurotechSLC Jekyll source."""
import json
import re
import sys
from datetime import date
from html import unescape
from pathlib import Path


def clean(text):
    return " ".join(unescape(re.sub(r"<[^>]+>", "", text)).split())


def section(source, name):
    return re.search(rf'<section id="{name}"[^>]*>(.*?)</section>', source, re.S)[1]


def link(source, pattern):
    return unescape(re.search(rf'href="({pattern})"', source)[1])


root = Path(sys.argv[1])
home = (root / "index.md").read_text(encoding="utf-8")
sections = []
for name in ("mission", "community", "education", "networking"):
    body = section(home, name)
    sections.append({
        "title": clean(re.search(r"<h2>(.*?)</h2>", body, re.S)[1]),
        "body": clean(re.search(r"<p>(.*?)</p>", body, re.S)[1]),
    })

posts = []
for post in sorted((root / "_posts").glob("*.md"), reverse=True):
    match = re.fullmatch(r"(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)", post.stem)
    if not match:
        continue
    published = date.fromisoformat(match[1])
    if published > date.today():
        continue
    _, metadata, body = post.read_text(encoding="utf-8").split("---", 2)
    if re.search(r"^published:\s*false\s*$", metadata, re.M | re.I):
        continue
    title = re.search(r"^title:\s*(.+)$", metadata, re.M)[1].strip().strip('"').strip("'")
    posts.append({
        "date": published.isoformat(),
        "title": title,
        "paragraphs": [clean(p) for p in re.split(r"\n\s*\n", body.strip()) if clean(p)],
    })

content = {
    "sections": sections,
    "slack": link(section(home, "join"), r"https://docs\.google\.com/forms/[^\s\"]+"),
    "newsletter": link(section(home, "join"), r"https://forms\.gle/[A-Za-z0-9]+"),
    "contact": link(section(home, "contact"), r"mailto:[\w.+-]+@[\w.-]+")[7:],
    "posts": posts[:3],
}
output = Path(__file__).resolve().parents[1] / "src/content/chapters/salt-lake-city.json"
output.write_text(json.dumps(content, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
