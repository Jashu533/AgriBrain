from flask import Flask, request, send_file, jsonify
from TTS.api import TTS
import uuid, os

# ✅ CREATE APP FIRST
app = Flask(__name__)

# ✅ CORS
@app.after_request
def cors(resp):
    resp.headers["Access-Control-Allow-Origin"] = "*"
    resp.headers["Access-Control-Allow-Headers"] = "Content-Type"
    resp.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
    return resp

os.makedirs("audio", exist_ok=True)

# ✅ XTTS MODEL (English + Hindi only)
tts = TTS(
    model_name="tts_models/multilingual/multi-dataset/xtts_v2",
    progress_bar=False,
    gpu=False
)

SUPPORTED_LANGS = ["en", "hi"]

@app.route("/api/tts", methods=["POST", "OPTIONS"])
def tts_api():
    if request.method == "OPTIONS":
        return jsonify({"ok": True}), 200

    data = request.get_json(silent=True)
    if not data or "text" not in data:
        return jsonify({"error": "Text is required"}), 400

    text = data["text"]
    language = data.get("language", "en")

    if language not in SUPPORTED_LANGS:
        return jsonify({
            "error": f"Language {language} not supported by backend"
        }), 400

    filename = f"audio/{uuid.uuid4()}.wav"

    tts.tts_to_file(
        text=text,
        file_path=filename,
        language=language,
        speaker="random"
    )

    return send_file(filename, mimetype="audio/wav")

if __name__ == "__main__":
    app.run(port=5002, debug=True)
