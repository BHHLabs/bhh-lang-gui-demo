import hashlib
import json
import unittest

from scripts.build_download_manifest import build_manifest


class DownloadManifestTests(unittest.TestCase):
    def test_no_release_has_no_downloads(self):
        result = build_manifest([], lambda _: b"")
        self.assertEqual(result["status"], "no_public_release")
        self.assertIsNone(result["current_release"])

    def test_only_existing_verified_release_assets_are_listed(self):
        package = b"real-package-bytes"
        digest = hashlib.sha256(package).hexdigest()
        manifest = {
            "version": "1.0.0", "commit_sha": "a" * 40,
            "test_status": "PASS", "build_status": "PASS",
            "products": [{"name": "BHH-Lang-SDK.zip", "version": "1.0.0", "platform": "any", "architecture": "any", "size_bytes": len(package), "sha256": digest}],
        }
        manifest_bytes = json.dumps(manifest).encode()
        sums = f"{hashlib.sha256(manifest_bytes).hexdigest()}  build-manifest.json\n{digest}  BHH-Lang-SDK.zip\n".encode()
        assets = {
            "build-manifest.json": {"name": "build-manifest.json", "size": len(manifest_bytes), "browser_download_url": "https://github.com/BHHLabs/bhh-lang-gui-demo/releases/download/v1.0.0/build-manifest.json"},
            "SHA256SUMS.txt": {"name": "SHA256SUMS.txt", "size": len(sums), "browser_download_url": "https://github.com/BHHLabs/bhh-lang-gui-demo/releases/download/v1.0.0/SHA256SUMS.txt"},
            "BHH-Lang-SDK.zip": {"name": "BHH-Lang-SDK.zip", "size": len(package), "digest": f"sha256:{digest}", "browser_download_url": "https://github.com/BHHLabs/bhh-lang-gui-demo/releases/download/v1.0.0/BHH-Lang-SDK.zip"},
            "random.bin": {"name": "random.bin", "size": 4, "browser_download_url": "https://github.com/BHHLabs/bhh-lang-gui-demo/releases/download/v1.0.0/random.bin"},
        }
        payloads = {"build-manifest.json": manifest_bytes, "SHA256SUMS.txt": sums}
        release = {"tag_name": "v1.0.0", "html_url": "https://github.com/BHHLabs/bhh-lang-gui-demo/releases/tag/v1.0.0", "published_at": "2026-12-13T00:00:00Z", "assets": list(assets.values())}
        result = build_manifest([release], lambda asset: payloads[asset["name"]])
        current = result["current_release"]
        self.assertEqual(result["status"], "ready")
        self.assertEqual([item["name"] for item in current["products"]], ["BHH-Lang-SDK.zip"])
        self.assertEqual(current["products"][0]["download_url"], assets["BHH-Lang-SDK.zip"]["browser_download_url"])

    def test_failed_release_is_not_exposed(self):
        result = build_manifest([{"tag_name": "v2.0.0", "published_at": "2026-12-13T00:00:00Z", "assets": []}], lambda _: b"")
        self.assertEqual(result["status"], "no_verified_public_release")


if __name__ == "__main__":
    unittest.main()
