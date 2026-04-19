import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = process.env.PORT || 3000;
const META_ACCESS_TOKEN = process.env.META_ACCESS_TOKEN || "";

function detectPlatform(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();

    if (host.includes("instagram.com")) return "instagram";
    if (host.includes("facebook.com") || host.includes("fb.watch")) return "facebook";
    if (host.includes("tiktok.com")) return "tiktok";
    return "unknown";
  } catch {
    return "unknown";
  }
}

function isValidUrl(value) {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "social-media-link-tool" });
});

app.post("/api/resolve", async (req, res) => {
  const { url } = req.body || {};

  if (!url || !isValidUrl(url)) {
    return res.status(400).json({
      ok: false,
      message: "URL tidak valid."
    });
  }

  const platform = detectPlatform(url);

  if (platform === "unknown") {
    return res.status(400).json({
      ok: false,
      message: "Platform belum didukung."
    });
  }

  try {
    if (platform === "instagram" || platform === "facebook") {
      if (!META_ACCESS_TOKEN) {
        return res.status(400).json({
          ok: false,
          platform,
          message: "META_ACCESS_TOKEN belum diatur. Isi environment variable lebih dulu."
        });
      }

      const endpoint = new URL("https://graph.facebook.com/v24.0/oembed_post");
      endpoint.searchParams.set("url", url);
      endpoint.searchParams.set("access_token", META_ACCESS_TOKEN);
      endpoint.searchParams.set("omitscript", "true");

      const response = await fetch(endpoint, {
        headers: {
          "User-Agent": "social-media-link-tool/1.0"
        }
      });
      const data = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          ok: false,
          platform,
          message: data?.error?.message || "Gagal mengambil oEmbed dari Meta.",
          raw: data
        });
      }

      return res.json({
        ok: true,
        platform,
        mode: "embed",
        data
      });
    }

    if (platform === "tiktok") {
      const endpoint = new URL("https://www.tiktok.com/oembed");
      endpoint.searchParams.set("url", url);

      const response = await fetch(endpoint, {
        headers: {
          "User-Agent": "social-media-link-tool/1.0"
        }
      });
      const data = await response.json();

      if (!response.ok) {
        return res.status(response.status).json({
          ok: false,
          platform,
          message: data?.message || "Gagal mengambil oEmbed TikTok.",
          raw: data
        });
      }

      return res.json({
        ok: true,
        platform,
        mode: "embed",
        data
      });
    }

    return res.status(400).json({
      ok: false,
      message: "Platform belum didukung."
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Terjadi error pada server.",
      error: error.message
    });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(new URL("./public/index.html", import.meta.url).pathname);
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
