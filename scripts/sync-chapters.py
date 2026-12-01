#!/usr/bin/env python3
"""Sync chapter snapshots from NeuroTechX/chapters and standalone chapter repos."""
from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import date
from html import unescape
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
CHAPTERS_DIR = ROOT / "src/content/chapters"
MANIFEST_PATH = CHAPTERS_DIR / "_sources.json"


def require_text(value: object, ctx: str = "field") -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{ctx}: expected nonempty text")
    return value


def safe_link(value: object, ctx: str = "href") -> str:
    href = require_text(value, ctx)
    address = urlsplit(href)
    if (address.scheme == "https" and address.hostname) or (
        address.scheme == "mailto" and "@" in address.path
    ):
        return href
    raise ValueError(f"{ctx}: expected an HTTPS or email link, got {href!r}")


def parse_sections(value: object, ctx: str = "sections") -> list[dict[str, str]]:
    if not isinstance(value, list) or not value:
        raise ValueError(f"{ctx}: expected a nonempty list of sections")
    return [
        {
            "title": require_text(sec["title"], f"{ctx}.title"),
            "body": require_text(sec["body"], f"{ctx}.body"),
        }
        for sec in value
    ]


def parse_links(value: object, ctx: str = "links") -> list[dict[str, str]]:
    if not isinstance(value, list) or not value:
        raise ValueError(f"{ctx}: expected a nonempty list of links")
    return [
        {
            "label": require_text(lnk["label"], f"{ctx}.label"),
            "href": safe_link(lnk["href"], f"{ctx}.href"),
        }
        for lnk in value
    ]


def parse_posts(value: object, ctx: str = "posts") -> list[dict[str, object]]:
    if not isinstance(value, list):
        raise ValueError(f"{ctx}: expected a list of posts")
    today = date.today().isoformat()
    parsed = []
    for item in value:
        pub = date.fromisoformat(require_text(item["date"], f"{ctx}.date")).isoformat()
        paras = item["paragraphs"]
        if not isinstance(paras, list) or not paras:
            raise ValueError(f"{ctx}.paragraphs: expected a nonempty list")
        parsed.append(
            {
                "date": pub,
                "title": require_text(item["title"], f"{ctx}.title"),
                "paragraphs": [require_text(p, f"{ctx}.paragraph") for p in paras],
            }
        )
    parsed.sort(key=lambda post: str(post["date"]), reverse=True)
    return [post for post in parsed if str(post["date"]) <= today][:3]


def normalize_community_json(data: dict, expected_slug: str) -> dict:
    if data.get("kind") != "chapter" or data.get("slug") != expected_slug:
        raise ValueError(f"Expected kind='chapter' and slug={expected_slug!r}")
    out: dict[str, object] = {
        key: require_text(data[key], f"{expected_slug}.{key}")
        for key in ("kind", "slug", "name", "location", "description")
    }
    out["sections"] = parse_sections(data["sections"], f"{expected_slug}.sections")
    out["links"] = parse_links(data["links"], f"{expected_slug}.links")
    out["posts"] = parse_posts(data["posts"], f"{expected_slug}.posts")
    if "fr" in data and isinstance(data["fr"], dict):
        fr_in = data["fr"]
        fr_out: dict[str, object] = {}
        for key in ("location", "description"):
            if key in fr_in:
                fr_out[key] = require_text(fr_in[key], f"{expected_slug}.fr.{key}")
        if "sections" in fr_in:
            fr_out["sections"] = parse_sections(fr_in["sections"], f"{expected_slug}.fr.sections")
        if "links" in fr_in:
            fr_out["links"] = parse_links(fr_in["links"], f"{expected_slug}.fr.links")
        if "posts" in fr_in:
            fr_out["posts"] = parse_posts(fr_in["posts"], f"{expected_slug}.fr.posts")
        if fr_out:
            out["fr"] = fr_out
    return out


def fetch_json(url: str) -> dict:
    req = Request(url, headers={"User-Agent": "neurotechx-website-chapter-sync/1.0"})
    with urlopen(req, timeout=20) as resp:
        return json.load(resp)


def import_jekyll_slc(slc_root: Path) -> dict:
    def clean(text: str) -> str:
        return " ".join(unescape(re.sub(r"<[^>]+>", "", text)).split())

    def section(source: str, name: str) -> str:
        match = re.search(rf'<section id="{name}"[^>]*>(.*?)</section>', source, re.S)
        if not match:
            raise ValueError(f"Missing section #{name} in NeurotechSLC index.md")
        return match[1]

    def extract_link(source: str, pattern: str) -> str:
        match = re.search(rf'href="({pattern})"', source)
        if not match:
            raise ValueError(f"Missing link matching {pattern} in NeurotechSLC index.md")
        return unescape(match[1])

    home = (slc_root / "index.md").read_text(encoding="utf-8")
    sections = []
    for name in ("mission", "community", "education", "networking"):
        body = section(home, name)
        sections.append(
            {
                "title": clean(re.search(r"<h2>(.*?)</h2>", body, re.S)[1]),
                "body": clean(re.search(r"<p>(.*?)</p>", body, re.S)[1]),
            }
        )

    posts = []
    posts_dir = slc_root / "_posts"
    if posts_dir.is_dir():
        for post in sorted(posts_dir.glob("*.md"), reverse=True):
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
            posts.append(
                {
                    "date": published.isoformat(),
                    "title": title,
                    "paragraphs": [clean(p) for p in re.split(r"\n\s*\n", body.strip()) if clean(p)],
                }
            )

    slack = extract_link(section(home, "join"), r"https://docs\.google\.com/forms/[^\s\"]+")
    newsletter = extract_link(section(home, "join"), r"https://forms\.gle/[A-Za-z0-9]+")
    contact = extract_link(section(home, "contact"), r"mailto:[\w.+-]+@[\w.-]+")[7:]
    raw = {
        "kind": "chapter",
        "slug": "salt-lake-city",
        "name": "NeurotechSLC",
        "location": "Salt Lake City, Utah",
        "description": "Meet the NeuroTechX community for neurotechnology and neuroengineering in Utah.",
        "sections": sections,
        "links": [
            {"label": "Events & calendar on Luma", "href": "https://lu.ma/neurotechslc"},
            {"label": "Sign up for the local newsletter", "href": newsletter},
            {"label": "Join the NeuroTechX Slack", "href": slack},
            {"label": f"Email {contact}", "href": f"mailto:{contact}"},
        ],
        "posts": posts[:3],
    }
    return normalize_community_json(raw, "salt-lake-city")


def discover_tagged(manifest: dict) -> None:
    known_urls = {
        entry.get("url", "")
        for entry in manifest["chapters"]
        if entry.get("url")
    }
    data = fetch_json("https://api.github.com/search/repositories?q=topic:neurotechx-chapter&sort=updated&per_page=50")
    items = data.get("items", [])
    print(f"Found {len(items)} public GitHub repo(s) tagged 'neurotechx-chapter':")
    for repo in items:
        raw_url = f"https://raw.githubusercontent.com/{repo['full_name']}/{repo['default_branch']}/community.json"
        status = "REGISTERED" if raw_url in known_urls else "CANDIDATE (add to _sources.json after review)"
        print(f"  - {repo['full_name']} ({repo['html_url']}) -> {status}")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--chapters-dir", type=Path, help="Optional local checkout of NeuroTechX/chapters")
    parser.add_argument("--slc-dir", type=Path, help="Optional local checkout of NeuroTechX/neurotechslc")
    parser.add_argument("--only", help="Sync only a single chapter slug")
    parser.add_argument("--discover-tagged", action="store_true", help="List public repos with topic:neurotechx-chapter")
    args = parser.parse_args()

    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    if args.discover_tagged:
        discover_tagged(manifest)
        return 0

    monorepo_base = manifest["monorepo"].rstrip("/")
    updated = 0
    skipped = 0

    for entry in manifest["chapters"]:
        slug = entry["slug"]
        if args.only and slug != args.only:
            continue
        src_type = entry["source"]

        if src_type == "chapters-monorepo":
            if args.chapters_dir:
                local_file = args.chapters_dir / "chapters" / slug / "community.json"
                raw = json.loads(local_file.read_text(encoding="utf-8"))
            else:
                raw = fetch_json(f"{monorepo_base}/chapters/{slug}/community.json")
            normalized = normalize_community_json(raw, slug)
        elif src_type == "community-json":
            if args.chapters_dir and not args.only:
                # Skip remote HTTP fetch when running offline local monorepo sync
                skipped += 1
                continue
            raw = fetch_json(entry["url"])
            normalized = normalize_community_json(raw, slug)
        elif src_type == "jekyll-slc":
            if args.slc_dir and (args.slc_dir / "index.md").is_file():
                normalized = import_jekyll_slc(args.slc_dir)
            else:
                print(f"Notice: skipping {slug} (no --slc-dir checkout provided).")
                skipped += 1
                continue
        else:
            raise ValueError(f"Unknown source type {src_type!r} for {slug}")

        target = CHAPTERS_DIR / f"{slug}.json"
        target.write_text(json.dumps(normalized, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        updated += 1

    print(f"Synced {updated} chapter snapshot(s) ({skipped} skipped).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
