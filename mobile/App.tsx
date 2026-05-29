import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, ScrollView, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Message, Role, Language, ModalType } from './types';
import { SUPPORTED_LANGUAGES, UI_TRANSLATIONS, MOCK_WEATHER_DATA, MOCK_CROP_PRICES, MOCK_NEWS } from './constants';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language | null>(null);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalType | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const lang = await AsyncStorage.getItem('farmer-chat-lang');
      if (lang) setLanguage(JSON.parse(lang));
      const hist = await AsyncStorage.getItem('farmer-chat-history');
      if (hist) setMessages(JSON.parse(hist));
    };
    loadData();
  }, []);

  useEffect(() => {
    if (language) AsyncStorage.setItem('farmer-chat-lang', JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    AsyncStorage.setItem('farmer-chat-history', JSON.stringify(messages));
  }, [messages]);

  const translations = language ? UI_TRANSLATIONS[language.code] : UI_TRANSLATIONS.en;

  const handleSendMessage = async (text: string, imageData: string | null = null) => {
    if (!text.trim() && !imageData) return;

    const userMessage: Message = {
      id: Date.now(),
      role: Role.USER,
      text,
      image: imageData,
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // For now, mock response
      const botResponseText = "This is a mock response from the bot.";

      const botMessage: Message = {
        id: Date.now() + 1,
        role: Role.BOT,
        text: botResponseText,
      };
      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error("Error processing chat:", error);
      const errorMessage: Message = {
        id: Date.now() + 1,
        role: Role.BOT,
        text: translations.errorMessage,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setMessages([]);
  };

  const handleClearChat = () => {
    Alert.alert(translations.clearChatConfirm, '', [
      { text: translations.cancel, style: 'cancel' },
      { text: 'OK', onPress: () => setMessages([]) },
    ]);
  };

  const renderModal = () => {
    switch (activeModal) {
      case ModalType.WEATHER:
        return (
          <View style={styles.modalContent}>
            <Text>{translations.weatherForecast}</Text>
            <TouchableOpacity onPress={() => setActiveModal(null)}>
              <Text>{translations.close}</Text>
            </TouchableOpacity>
          </View>
        );
      case ModalType.MARKET_PRICES:
        return (
          <View style={styles.modalContent}>
            <Text>{translations.liveMarketPrices}</Text>
            <TouchableOpacity onPress={() => setActiveModal(null)}>
              <Text>{translations.close}</Text>
            </TouchableOpacity>
          </View>
        );
      case ModalType.BUDGET:
        return (
          <View style={styles.modalContent}>
            <Text>{translations.budgetTracker}</Text>
            <TouchableOpacity onPress={() => setActiveModal(null)}>
              <Text>{translations.close}</Text>
            </TouchableOpacity>
          </View>
        );
      case ModalType.NEWS:
        return (
          <View style={styles.modalContent}>
            <Text>{translations.agriNews}</Text>
            <TouchableOpacity onPress={() => setActiveModal(null)}>
              <Text>{translations.close}</Text>
            </TouchableOpacity>
          </View>
        );
      default:
        return null;
    }
  };

  if (!language) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>{UI_TRANSLATIONS.en.selectLanguage}</Text>
        {SUPPORTED_LANGUAGES.map(lang => (
          <TouchableOpacity key={lang.code} style={styles.langButton} onPress={() => handleLanguageSelect(lang)}>
            <Text style={styles.langText}>{lang.name}</Text>
          </TouchableOpacity>
        ))}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.main}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setSidebarOpen(!isSidebarOpen)}>
            <Text style={styles.headerText}>Menu</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveModal(ModalType.WEATHER)}>
            <Text style={styles.headerText}>{translations.weather}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleClearChat}>
            <Text style={styles.headerText}>{translations.clearChat}</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.chatContainer}>
          {messages.map(msg => (
            <View key={msg.id} style={styles.message}>
              <Text style={msg.role === Role.USER ? styles.userText : styles.botText}>{msg.text}</Text>
            </View>
          ))}
          {isLoading && <Text style={styles.loadingText}>{translations.botTyping}</Text>}
        </ScrollView>
        <View style={styles.input}>
          <Text>Chat Input Here</Text>
        </View>
      </View>
      {activeModal && (
        <Modal visible={true} onRequestClose={() => setActiveModal(null)}>
          {renderModal()}
        </Modal>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f9ff' },
  title: { fontSize: 24, textAlign: 'center', marginTop: 50 },
  langButton: { padding: 10, margin: 10, backgroundColor: '#10b981', borderRadius: 5 },
  langText: { color: '#fff', textAlign: 'center' },
  main: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, backgroundColor: '#10b981' },
  headerText: { color: '#fff', fontSize: 16 },
  chatContainer: { flex: 1, padding: 10 },
  message: { marginBottom: 10 },
  userText: { textAlign: 'right', backgroundColor: '#e0f2fe', padding: 10, borderRadius: 5 },
  botText: { textAlign: 'left', backgroundColor: '#f0f9ff', padding: 10, borderRadius: 5 },
  loadingText: { textAlign: 'center', fontStyle: 'italic' },
  input: { padding: 10, backgroundColor: '#fff' },
  modalContent: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
});

export default App;
