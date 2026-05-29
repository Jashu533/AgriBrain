// server/tts-server.ts
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import googleTTS from "google-tts-api"; // default import for CommonJS compat

const app = express();
const PORT = +(process.env.TTS_PORT || 3001);

app.use(cors());
app.use(bodyParser.json({ limit: "1mb" }));

/**
 * POST /api/tts
 * Body: { text: string, lang: string }
 * Response: { url: string }  - a publicly accessible TTS url (Google Translate TTS)
 *
 * NOTE: google-tts-api returns a GET URL to google translate TTS audio.
 * We return that url to frontend so it can create Audio(url).
 */
app.post("/api/tts", (req, res) => {
  try {
    const { text, lang } = req.body;
    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Missing text" });
    }
    // lang should be a short code: 'kn', 'te', 'es', 'hi', 'en' etc.
    const ttsLang = (lang || "en").toString();

    // google-tts-api options
    const url = (googleTTS as any).getAudioUrl(text, {
      lang: ttsLang,
      slow: false,
      host: "https://translate.google.com", // recommended host
    });

    return res.json({ url });
  } catch (err: any) {
    console.error("TTS Error:", err);
    return res.status(500).json({ error: "TTS failure" });
  }
});

// simple health
app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`TTS server listening at http://localhost:${PORT}`);
});
