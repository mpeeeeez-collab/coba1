const form = document.getElementById("form");
const urlInput = document.getElementById("url");
const statusBox = document.getElementById("status");
const resultBox = document.getElementById("result");

function setStatus(message, isError = false) {
  statusBox.textContent = message;
  statusBox.className = isError ? "status error" : "status";
}

function escapeHtml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const url = urlInput.value.trim();
  resultBox.innerHTML = "";
  setStatus("Memproses...");

  try {
    const response = await fetch("/api/resolve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ url })
    });

    const json = await response.json();

    if (!response.ok || !json.ok) {
      setStatus(json.message || "Gagal memproses link.", true);
      return;
    }

    const data = json.data || {};
    const title = escapeHtml(data.title || "Tanpa judul");
    const author = escapeHtml(data.author_name || "Tidak diketahui");
    const provider = escapeHtml(data.provider_name || json.platform || "Sumber");
    const thumb = data.thumbnail_url || "";
    const html = data.html || "";

    setStatus(`Berhasil membaca link dari ${json.platform}.`);

    resultBox.innerHTML = `
      <div class="embed-card">
        <div class="meta-top">
          <span class="badge">${provider}</span>
        </div>
        <h2>${title}</h2>
        <p class="muted">Sumber: ${author}</p>
        ${thumb ? `<img src="${thumb}" alt="thumbnail" class="thumb" />` : ""}
        <div class="embed-box">${html || "<p class='muted'>Embed HTML tidak tersedia.</p>"}</div>
      </div>
    `;
  } catch (error) {
    setStatus(error.message || "Terjadi kesalahan.", true);
  }
});
