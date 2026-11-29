"""Fetch the public NeuroTechSF data file and update the website snapshot."""
import json
from datetime import date
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import urlopen

SOURCE = "https://raw.githubusercontent.com/NeuroTechX/neurotechsf-site/main/community.json"
TARGET = Path(__file__).resolve().parents[1] / "src/content/chapters/san-francisco.json"


def require_text(value):
    if not isinstance(value, str) or not value.strip():
        raise ValueError("Expected nonempty text")
    return value


def records(value, fields):
    if not isinstance(value, list):
        raise ValueError("Expected a list of records")
    return [{field: parse(record[field]) for field, parse in fields.items()} for record in value]


def safe_link(value):
    address = urlsplit(require_text(value))
    if (address.scheme == "https" and address.hostname) or (
        address.scheme == "mailto" and "@" in address.path
    ):
        return value
    raise ValueError("Expected an HTTPS or email link")


def paragraphs(value):
    if not isinstance(value, list):
        raise ValueError("Expected a list of post paragraphs")
    return [require_text(paragraph) for paragraph in value]


with urlopen(SOURCE, timeout=20) as response:
    data = json.load(response)

if data["kind"] != "chapter" or data["slug"] != "san-francisco":
    raise ValueError("Expected the San Francisco chapter")

posts = records(data["posts"], {
    "title": require_text,
    "date": lambda value: date.fromisoformat(value).isoformat(),
    "paragraphs": paragraphs,
})
posts.sort(key=lambda post: post["date"], reverse=True)
output = {key: require_text(data[key]) for key in ("kind", "slug", "name", "location", "description")}
output["sections"] = records(data["sections"], {"title": require_text, "body": require_text})
output["links"] = records(data["links"], {"label": require_text, "href": safe_link})
output["posts"] = [post for post in posts if post["date"] <= date.today().isoformat()][:3]
TARGET.write_text(json.dumps(output, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
