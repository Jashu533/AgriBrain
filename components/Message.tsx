import React, { useCallback } from "react";
import { Message, Role } from "../types";
import { speakText } from "../services/ttsService";

interface MessageProps {
  message: Message;
  languageCode: "en" | "hi" | "kn" | "te";
}

const MessageComponent: React.FC<MessageProps> = ({
  message,
  languageCode,
}) => {
  const isUser =
    message.role === "user" ||
    message.role === Role.USER;

  // Browser TTS (English + Hindi)
  const speakWithBrowserTTS = (text: string, lang: string) => {
    if (!("speechSynthesis" in window)) {
      alert("Speech synthesis not supported");
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;

    const voices = synth.getVoices();
    const voice =
      voices.find(v => v.lang === lang) ||
      voices.find(v => v.lang.startsWith(lang.split("-")[0]));

    if (voice) utterance.voice = voice;
    synth.speak(utterance);
  };

  const handleSpeak = useCallback(() => {
    if (!message.text || isUser) return;

    // English & Hindi → Browser TTS
    if (languageCode === "en") {
      speakWithBrowserTTS(message.text, "en-IN");
    } else if (languageCode === "hi") {
      speakWithBrowserTTS(message.text, "hi-IN");
    }
    // Kannada & Telugu → Coqui TTS backend
    else {
      speakText(message.text, languageCode);
    }
  }, [message.text, languageCode, isUser]);

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`p-3 rounded-2xl max-w-sm shadow ${
          isUser
            ? "bg-blue-600 text-white rounded-br-none"
            : "bg-white text-gray-800 rounded-bl-none"
        }`}
      >
        {message.text && (
          <p className="whitespace-pre-wrap">
            {isUser ? "You: " : ""}
            {message.text}
          </p>
        )}

        {!isUser && message.text && (
          <button
            onClick={handleSpeak}
            className="mt-2 px-2 py-1 text-xs rounded-full bg-gray-100 hover:bg-gray-200"
          >
            🔊 Listen
          </button>
        )}
      </div>
    </div>
  );
};

export default MessageComponent;
