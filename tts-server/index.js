// tts-server/index.js
import express from 'express';
import cors from 'cors';
import googleTTS from 'google-tts-api'; // default import (CommonJS wrapper)
import fetch from 'node-fetch';   // ✅ THIS IS THE FIX

// google-tts-api is a CommonJS module, so we take functions from the default export
const { getAudioUrl } = googleTTS;

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Simple health check (optional)
app.get('/', (req, res) => {
  res.send('TTS server is running');
});

app.post('/api/tts', async (req, res) => {
  try {
    const { text, lang } = req.body;

    if (!text || !lang) {
      return res.status(400).json({ error: 'text and lang are required' });
    }

    console.log('TTS request:', { text, lang });

    // Get a Google Translate TTS URL for the text & language
    const url = getAudioUrl(text, {
      lang,               // e.g. 'en', 'hi', 'kn', 'te'
      slow: false,
      host: 'https://translate.google.com',
    });

    // Fetch the MP3 data from Google and stream it back
    const response = await fetch(url);

    if (!response.ok) {
      console.error('Failed to fetch audio from Google TTS:', response.status, response.statusText);
      return res.status(500).json({ error: 'Failed to fetch TTS audio from Google' });
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', buffer.length);
    res.send(buffer);
  } catch (err) {
    console.error('TTS Error:', err);
    res.status(500).json({ error: 'TTS request failed' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ TTS server running on http://localhost:${PORT}`);
});
