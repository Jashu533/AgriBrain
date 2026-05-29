export async function speakText(
  text: string,
  language: "en" | "hi" | "kn" | "te"
) {
  try {
    const response = await fetch("http://localhost:5002/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, language }),
    });

    if (!response.ok) {
      throw new Error(`TTS failed: ${response.status}`);
    }

    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);

    const audio = new Audio(audioUrl);
    audio.muted = false;
    await audio.play();
  } catch (err) {
    console.error("Coqui TTS error:", err);
    alert("Unable to play audio for this language right now.");
  }
}
