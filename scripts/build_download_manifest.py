"""Create a public download manifest only from verified public releases."""
from __future__ import annotations

import hashlib
import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

REPOSITORY = "BHHLabs/bhh-lang-gui-demo"
API = f"https://api.github.com/repos/{REPOSITORY}/releases?per_page=100"
DOWNLOAD_PREFIX = f"https://github.com/{REPOSITORY}/releases/download/"
ROOT = Path(__file__).resolve().parents[1]
PRODUCT_LABELS = {
    "BHH-Lang-Windows-x64-Portable.zip": "BHH Lang Portable · Windows x64",
    "BHH-Lang-CLI-Windows-x64.exe": "BHH Lang CLI · Windows x64",
    "BHH-Lang-SDK.zip": "BHH Lang SDK",
    "BHH-Standard-Library.zip": "BHH Standard Library",
    "BHH-Documentation.zip": "Tài liệu BHH Lang",
}
SHA = re.compile(r"^[0-9a-f]{64}$")


def _headers() -> dict[str, str]:
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "BHHLabs-BHH-Download-Center"}
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    return headers


def _fetch(url: str) -> bytes:
    if not url.startswith(DOWNLOAD_PREFIX) and url != API:
        raise ValueError("Refusing to fetch URL outside the public BHH Playground repository")
    with urlopen(Request(url, headers=_headers()), timeout=20) as response:
        if response.status != 200:
            raise OSError(f"GitHub returned HTTP {response.status}")
        return response.read()


def _checksums(text: str) -> dict[str, str]:
    result = {}
    for line in text.splitlines():
        digest, separator, name = line.partition("  ")
        if separator and SHA.fullmatch(digest) and name:
            result[name] = digest
    return result


def verify_release(release: dict, fetch_asset) -> dict | None:
    if release.get("draft") or not release.get("published_at"):
        return None
    tag = release.get("tag_name", "")
    assets = {item.get("name"): item for item in release.get("assets", []) if item.get("name")}
    manifest_asset = assets.get("build-manifest.json")
    sums_asset = assets.get("SHA256SUMS.txt")
    if not manifest_asset or not sums_asset:
        return None
    try:
        manifest_bytes = fetch_asset(manifest_asset)
        sums = _checksums(fetch_asset(sums_asset).decode("utf-8"))
        if sums.get("build-manifest.json") != hashlib.sha256(manifest_bytes).hexdigest():
            return None
        build = json.loads(manifest_bytes.decode("utf-8"))
    except (OSError, ValueError, UnicodeDecodeError, json.JSONDecodeError):
        return None
    if build.get("build_status") != "PASS" or build.get("test_status") != "PASS":
        return None
    commit = build.get("commit_sha", "")
    if not re.fullmatch(r"(?:[0-9a-f]{40}|[0-9a-f]{64})", commit):
        return None

    products = []
    for record in build.get("products", []):
        name = record.get("name")
        asset = assets.get(name)
        digest = record.get("sha256", "")
        if name not in PRODUCT_LABELS or not asset or not SHA.fullmatch(digest):
            continue
        if asset.get("size") != record.get("size_bytes") or sums.get(name) != digest:
            continue
        api_digest = asset.get("digest")
        if api_digest and api_digest != f"sha256:{digest}":
            continue
        url = asset.get("browser_download_url", "")
        if not url.startswith(DOWNLOAD_PREFIX):
            continue
        products.append({
            "name": name,
            "label": PRODUCT_LABELS[name],
            "version": record.get("version", build.get("version")),
            "platform": record.get("platform", "any"),
            "architecture": record.get("architecture", "any"),
            "test_status": "PASS",
            "build_status": "PASS",
            "size_bytes": asset["size"],
            "sha256": digest,
            "download_url": url,
        })
    if not products:
        return None
    supporting = []
    for name, label in (("SHA256SUMS.txt", "SHA-256 checksums"), ("RELEASE_NOTES.md", "Ghi chú phát hành")):
        asset = assets.get(name)
        if asset and asset.get("browser_download_url", "").startswith(DOWNLOAD_PREFIX):
            supporting.append({"name": name, "label": label, "download_url": asset["browser_download_url"]})
    return {
        "tag_name": tag,
        "name": release.get("name") or tag,
        "release_url": release.get("html_url"),
        "published_at": release["published_at"],
        "prerelease": bool(release.get("prerelease")),
        "version": build.get("version"),
        "commit_sha": commit,
        "test_status": "PASS",
        "build_status": "PASS",
        "products": products,
        "supporting_assets": supporting,
    }


def build_manifest(releases: list[dict], fetch_asset) -> dict:
    candidates = sorted(
        (item for item in releases if not item.get("draft") and item.get("published_at")),
        key=lambda item: item["published_at"], reverse=True,
    )
    verified = [item for item in (verify_release(release, fetch_asset) for release in candidates) if item]
    if not verified:
        return {
            "schema_version": 1,
            "repository": REPOSITORY,
            "status": "no_public_release" if not candidates else "no_verified_public_release",
            "generated_at_utc": datetime.now(timezone.utc).isoformat(),
            "current_release": None,
        }
    stable = next((item for item in verified if not item["prerelease"]), None)
    chosen = stable or verified[0]
    return {
        "schema_version": 1,
        "repository": REPOSITORY,
        "status": "ready",
        "generated_at_utc": datetime.now(timezone.utc).isoformat(),
        "current_release": chosen,
    }


def main() -> int:
    releases = json.loads(_fetch(API).decode("utf-8"))
    manifest = build_manifest(releases, lambda asset: _fetch(asset["browser_download_url"]))
    output = ROOT / "download-manifest.json"
    old = json.loads(output.read_text(encoding="utf-8")) if output.exists() else None
    if manifest["status"] != "ready" and old and old.get("status") == "ready":
        print("No verified replacement release; preserving existing verified download manifest.")
        return 0
    output.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"status": manifest["status"], "tag": (manifest.get("current_release") or {}).get("tag_name"), "products": len((manifest.get("current_release") or {}).get("products", []))}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
