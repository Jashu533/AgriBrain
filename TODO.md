# TODO: Add Voice Functionality to Chatbot

- [ ] Create services/voiceService.ts with speakText and stopSpeaking functions
- [ ] Update components/Message.tsx to add import for speakText, add currentLanguageCode prop, add handleSpeak function, and add voice button for bot messages
- [ ] Update components/ChatWindow.tsx to add currentLanguageCode prop and pass it to MessageComponent
- [ ] Update App.tsx to pass currentLanguageCode to ChatWindow
