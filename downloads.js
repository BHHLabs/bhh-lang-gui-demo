"use strict";
(() => {
  const status = document.getElementById("download-status");
  const cards = document.getElementById("download-cards");
  const releaseLink = document.getElementById("download-release-link");
  const updated = document.getElementById("download-updated");
  const expectedPrefix = "https://github.com/BHHLabs/bhh-lang-gui-demo/releases/download/";

  function safeReleaseUrl(value) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" && parsed.hostname === "github.com" && parsed.href.startsWith(expectedPrefix) ? parsed.href : null;
    } catch { return null; }
  }

  function safeReleasePage(value) {
    try {
      const parsed = new URL(value);
      return parsed.protocol === "https:" && parsed.hostname === "github.com" && parsed.pathname.startsWith("/BHHLabs/bhh-lang-gui-demo/releases/") ? parsed.href : null;
    } catch { return null; }
  }

  function addCard(product) {
    if (!product || typeof product !== "object" || typeof product.sha256 !== "string" || !/^[a-f0-9]{64}$/i.test(product.sha256) || typeof product.version !== "string" || !product.version.trim() || typeof (product.label || product.name) !== "string") return;
    const url = safeReleaseUrl(product.download_url);
    if (!url || !Number.isSafeInteger(product.size_bytes) || product.size_bytes <= 0) return;
    const card = document.createElement("article");
    card.className = "download-card";
    const title = document.createElement("h3");
    title.textContent = product.label || product.name;
    const details = document.createElement("p");
    const mib = (product.size_bytes / (1024 * 1024)).toFixed(2);
    details.textContent = `v${product.version} · ${mib} MiB · SHA-256 ${product.sha256}`;
    const button = document.createElement("a");
    button.className = "action";
    button.href = url;
    button.rel = "noopener noreferrer";
    button.textContent = "Tải xuống";
    card.append(title, details, button);
    cards.append(card);
  }

  fetch("download-manifest.json", { cache: "no-store" })
    .then(response => { if (!response.ok) throw new Error("Manifest chưa được phát hành"); return response.json(); })
    .then(manifest => {
      const release = manifest && manifest.current_release;
      if (!manifest || manifest.status !== "ready" || !release || release.test_status !== "PASS" || release.build_status !== "PASS") {
        status.textContent = "Chưa có gói công khai đã kiểm thử. Liên kết tải sẽ hiện sau khi có release hợp lệ.";
        return;
      }
      const products = Array.isArray(release.products) ? release.products : [];
      products.forEach(addCard);
      if (!cards.children.length) {
        status.textContent = "Release hiện chưa có artifact tải xuống hợp lệ.";
        return;
      }
      const releaseUrl = safeReleasePage(release.release_url);
      if (releaseUrl) { releaseLink.href = releaseUrl; releaseLink.hidden = false; }
      const time = new Date(release.published_at);
      updated.textContent = Number.isNaN(time.valueOf()) ? "" : `Cập nhật ${time.toLocaleDateString("vi-VN")}`;
      status.textContent = `${release.tag_name}${release.prerelease ? " · bản thử nghiệm" : " · ổn định"} · Test PASS · Build PASS`;
    })
    .catch(() => { status.textContent = "Chưa đọc được thông tin release công khai. Không có liên kết tải giả."; });
})();

