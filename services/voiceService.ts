const response = await fetch("http://localhost:3001/api/tts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text, lang: language }),
  });

  const data = await response.json();
  const audioUrl = data.url;

  const audio = new Audio(audioUrl);
  audio.play();
};
=======
export const speakText = async (text: string, language: string) => {
  const response = await fetch("http://localhost:3001/api/tts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text, language }),
  });

  const audioBlob = await response.blob();
  const audioUrl = URL.createObjectURL(audioBlob);

  const audio = new Audio(audioUrl);
  audio.play();
};
