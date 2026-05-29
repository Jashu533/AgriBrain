import { Language, AllTranslations, WeatherData, CropPrice, NewsArticle } from './types';

export const SUPPORTED_LANGUAGES: Language[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'es', name: 'Español (Spanish)' },
];

export const UI_TRANSLATIONS: AllTranslations = {
    en: {
        // App
        appName: "🌾 Smart Farmer Chatbot",
        // Language Selector
        selectLanguage: "Select Your Language",
        // Header
        weather: "Weather",
        clearChat: "Clear Chat",
        clearChatConfirm: "Are you sure you want to clear all chat history? This action cannot be undone.",
        // Sidebar
        menu: "Menu",
        news: "News",
        history: "History",
        marketPrices: "Market Prices",
        budgetAndExpenses: "Budget & Expenses",
        // Chat Input
        placeholder: "Ask me about farming, weather, or prices...",
        send: "Send",
        uploadImage: "Upload Image",
        // Chat Window
        welcomeMessage: "Hello! How can I help you with your farming needs today?",
        botTyping: "Bot is typing...",
        // Modals
        close: "Close",
        // Weather Modal
        weatherForecast: "Weather Forecast",
        currentWeather: "Current Weather",
        temperature: "Temperature",
        humidity: "Humidity",
        // Market Prices Modal
        liveMarketPrices: "Live Market Prices",
        crop: "Crop",
        price: "Price",
        change: "Change",
        enterCropName: "Enter crop name (e.g., tomato, wheat)",
        search: "Search",
        loading: "Loading...",
        selectState: "Select State (Optional)",
        allStates: "All States",
        pricePerKg: "Price / kg",
        pricePerQuintal: "Price / quintal",
        source: "Source",
        lastUpdated: "Last updated",
        pleaseEnterCrop: "Please enter a crop name.",
        // Budget Modal
        budgetTracker: "Budget & Expense Tracker",
        addTransaction: "Add Transaction",
        type: "Type",
        profit: "Budget",
        loss: "Expense",
        balance: "Balance",
        category: "Category",
        amount: "Amount",
        date: "Date",
        add: "Add",
        actions: "Actions",
        edit: "Edit",
        delete: "Delete",
        save: "Save",
        cancel: "Cancel",
        deleteConfirm: "Are you sure you want to delete this entry?",
        // News Modal
        agriNews: "Agriculture News",
        // General
        errorMessage: "Sorry, I encountered an error. Please try again.",
    },
    hi: {
        // App
        appName: "🌾 स्मार्ट फार्मर चैटबॉट",
        // Language Selector
        selectLanguage: "अपनी भाषा चुनें",
        // Header
        weather: "मौसम",
        clearChat: "चैट साफ़ करें",
        clearChatConfirm: "क्या आप वाकई सभी चैट इतिहास को साफ़ करना चाहते हैं? यह कार्रवाई पूर्ववत नहीं की जा सकती।",
        // Sidebar
        menu: "मेन्यू",
        news: "समाचार",
        history: "इतिहास",
        marketPrices: "बाजार मूल्य",
        budgetAndExpenses: "बजट और व्यय",
        // Chat Input
        placeholder: "खेती, मौसम, या कीमतों के बारे में पूछें...",
        send: "भेजें",
        uploadImage: "छवि अपलोड करें",
        // Chat Window
        welcomeMessage: "नमस्ते! मैं आज आपकी खेती की जरूरतों में कैसे मदद कर सकता हूँ?",
        botTyping: "बॉट टाइप कर रहा है...",
        // Modals
        close: "बंद करें",
        // Weather Modal
        weatherForecast: "मौसम पूर्वानुमान",
        currentWeather: "वर्तमान मौसम",
        temperature: "तापमान",
        humidity: "आर्द्रता",
        // Market Prices Modal
        liveMarketPrices: "लाइव बाजार मूल्य",
        crop: "फसल",
        price: "कीमत",
        change: "बदलाव",
        enterCropName: "फसल का नाम दर्ज करें (जैसे, टमाटर, गेहूं)",
        search: "खोजें",
        loading: "लोड हो रहा है...",
        selectState: "राज्य चुनें (वैकल्पिक)",
        allStates: "सभी राज्य",
        pricePerKg: "कीमत / किलो",
        pricePerQuintal: "कीमत / क्विंटल",
        source: "स्रोत",
        lastUpdated: "अंतिम अपडेट",
        pleaseEnterCrop: "कृपया फसल का नाम दर्ज करें।",
        // Budget Modal
        budgetTracker: "बजट और व्यय ट्रैकर",
        addTransaction: "लेनदेन जोड़ें",
        type: "प्रकार",
        profit: "बजट",
        loss: "व्यय",
        balance: "बैलेंस",
        category: "श्रेणी",
        amount: "रकम",
        date: "तारीख",
        add: "जोड़ें",
        actions: "कार्रवाई",
        edit: "संपादित करें",
        delete: "हटाएं",
        save: "सहेजें",
        cancel: "रद्द करें",
        deleteConfirm: "क्या आप वाकई इस प्रविष्टि को हटाना चाहते हैं?",
        // News Modal
        agriNews: "कृषि समाचार",
        // General
        errorMessage: "क्षमा करें, मुझे एक त्रुटि का सामना करना पड़ा। कृपया पुनः प्रयास करें।",
    },
    kn: {
        // App
        appName: "🌾 ಸ್ಮಾರ್ಟ್ ಫಾರ್ಮರ್ ಚಾಟ್‌ಬಾಟ್",
        // Language Selector
        selectLanguage: "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        // Header
        weather: "ಹವಾಮಾನ",
        clearChat: "ಚಾಟ್ ತೆರವುಗೊಳಿಸಿ",
        clearChatConfirm: "ನೀವು ಎಲ್ಲಾ ಚಾಟ್ ಇತಿಹಾಸವನ್ನು ತೆರವುಗೊಳಿಸಲು ಖಚಿತವಾಗಿ ಬಯಸುವಿರಾ? ಈ ಕ್ರಿಯೆಯನ್ನು ರದ್ದುಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ.",
        // Sidebar
        menu: "ಮೆನು",
        news: "ಸುದ್ದಿ",
        history: "ಇತಿಹಾಸ",
        marketPrices: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
        budgetAndExpenses: "ಬಜೆಟ್ ಮತ್ತು ವೆಚ್ಚಗಳು",
        // Chat Input
        placeholder: "ಕೃಷಿ, ಹವಾಮಾನ, ಅಥವಾ ಬೆಲೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
        send: "ಕಳುಹಿಸು",
        uploadImage: "ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
        // Chat Window
        welcomeMessage: "ನಮಸ್ಕಾರ! ಇಂದು ನಿಮ್ಮ ಕೃಷಿ ಅಗತ್ಯಗಳಿಗೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",
        botTyping: "ಬಾಟ್ ಟೈಪ್ ಮಾಡುತ್ತಿದೆ...",
        // Modals
        close: "ಮುಚ್ಚಿ",
        // Weather Modal
        weatherForecast: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ",
        currentWeather: "ಪ್ರಸ್ತುತ ಹವಾಮಾನ",
        temperature: "ತಾಪಮಾನ",
        humidity: "ಆರ್ದ್ರತೆ",
        // Market Prices Modal
        liveMarketPrices: "ಲೈವ್ ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
        crop: "ಬೆಳೆ",
        price: "ಬೆಲೆ",
        change: "ಬದಲಾವಣೆ",
        enterCropName: "ಬೆಳೆ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (ಉದಾ., ಟೊಮೇಟೊ, ಗೋಧಿ)",
        search: "ಹುಡುಕಿ",
        loading: "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
        selectState: "ರಾಜ್ಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ (ಐಚ್ಛಿಕ)",
        allStates: "ಎಲ್ಲಾ ರಾಜ್ಯಗಳು",
        pricePerKg: "ಬೆಲೆ / ಕೆಜಿ",
        pricePerQuintal: "ಬೆಲೆ / ಕ್ವಿಂಟಾಲ್",
        source: "ಮೂಲ",
        lastUpdated: "ಕೊನೆಯ ನವೀಕರಣ",
        pleaseEnterCrop: "ದಯವಿಟ್ಟು ಬೆಳೆ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
        // Budget Modal
        budgetTracker: "ಬಜೆಟ್ ಮತ್ತು ವೆಚ್ಚ ಟ್ರ್ಯಾಕರ್",
        addTransaction: "ವಹಿವಾಟು ಸೇರಿಸಿ",
        type: "ಪ್ರಕಾರ",
        profit: "ಬಜೆಟ್",
        loss: "ವೆಚ್ಚ",
        balance: "ಸಮತೋಲನ",
        category: "ವರ್ಗ",
        amount: "ಮೊತ್ತ",
        date: "ದಿನಾಂಕ",
        add: "ಸೇರಿಸಿ",
        actions: "ಕ್ರಿಯೆಗಳು",
        edit: "ಸಂಪಾದಿಸಿ",
        delete: "ಅಳಿಸಿ",
        save: "ಉಳಿಸಿ",
        cancel: "ರದ್ದುಮಾಡಿ",
        deleteConfirm: "ಈ ನಮೂದನ್ನು ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುವಿರಾ?",
        // News Modal
        agriNews: "ಕೃಷಿ ಸುದ್ದಿ",
        // General
        errorMessage: "ಕ್ಷಮಿಸಿ, ನಾನು ದೋಷವನ್ನು ಎದುರಿಸಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    },
    te: {
        // App
        appName: "🌾 స్మార్ట్ ఫార్మర్ చాట్‌బాట్",
        // Language Selector
        selectLanguage: "మీ భాషను ఎంచుకోండి",
        // Header
        weather: "వాతావరణం",
        clearChat: "చాట్ క్లియర్ చేయండి",
        clearChatConfirm: "మీరు మొత్తం చాట్ చరిత్రను క్లియర్ చేయాలని ఖచ్చితంగా అనుకుంటున్నారా? ఈ చర్యను రద్దు చేయలేరు.",
        // Sidebar
        menu: "మెనూ",
        news: "వార్తలు",
        history: "చరిత్ర",
        marketPrices: "మార్కెట్ ధరలు",
        budgetAndExpenses: "బడ్జెట్ & ఖర్చులు",
        // Chat Input
        placeholder: "వ్యవసాయం, వాతావరణం, లేదా ధరల గురించి అడగండి...",
        send: "పంపు",
        uploadImage: "చిత్రాన్ని అప్‌లోడ్ చేయండి",
        // Chat Window
        welcomeMessage: "నమస్కారం! ఈ రోజు మీ వ్యవసాయ అవసరాలకు నేను ఎలా సహాయపడగలను?",
        botTyping: "బాట్ టైప్ చేస్తోంది...",
        // Modals
        close: "మూసివేయి",
        // Weather Modal
        weatherForecast: "వాతావరణ సూచన",
        currentWeather: "ప్రస్తుత వాతావరణం",
        temperature: "ఉష్ణోగ్రత",
        humidity: "తేమ",
        // Market Prices Modal
        liveMarketPrices: "ప్రత్యక్ష మార్కెట్ ధరలు",
        crop: "పంట",
        price: "ధర",
        change: "మార్పు",
        enterCropName: "పంట పేరును నమోదు చేయండి (ఉదా., టమోటా, గోధుమ)",
        search: "వెతకండి",
        loading: "లోడ్ అవుతోంది...",
        selectState: "రాష్ట్రాన్ని ఎంచుకోండి (ఐచ్ఛికం)",
        allStates: "అన్ని రాష్ట్రాలు",
        pricePerKg: "ధర / కేజీ",
        pricePerQuintal: "ధర / క్వింటాల్",
        source: "మూలం",
        lastUpdated: "చివరిగా నవీకరించబడింది",
        pleaseEnterCrop: "దయచేసి పంట పేరును నమోదు చేయండి.",
        // Budget Modal
        budgetTracker: "బడ్జెట్ & ఖర్చుల ట్రాకర్",
        addTransaction: "లావాదేవీని జోడించండి",
        type: "రకం",
        profit: "బడ్జెట్",
        loss: "వ్యయం",
        balance: "సమతుల్యం",
        category: "వర్గం",
        amount: "మొత్తం",
        date: "తేదీ",
        add: "జోడించు",
        actions: "చర్యలు",
        edit: "సవరించు",
        delete: "తొలగించు",
        save: "సేవ్ చేయి",
        cancel: "రద్దు చేయి",
        deleteConfirm: "మీరు ఈ ఎంట్రీని తొలగించాలని ఖచ్చితంగా అనుకుంటున్నారా?",
        // News Modal
        agriNews: "వ్యవసాయ వార్తలు",
        // General
        errorMessage: "క్షమించండి, నేను లోపాన్ని ఎదుర్కొన్నాను. దయచేసి మళ్లీ ప్రయత్నించండి.",
    },
    es: {
        // App
        appName: "🌾 Chatbot Agricultor Inteligente",
        // Language Selector
        selectLanguage: "Seleccione su idioma",
        // Header
        weather: "Clima",
        clearChat: "Limpiar Chat",
        clearChatConfirm: "¿Estás seguro de que quieres borrar todo el historial de chat? Esta acción no se puede deshacer.",
        // Sidebar
        menu: "Menú",
        news: "Noticias",
        history: "Historial",
        marketPrices: "Precios de Mercado",
        budgetAndExpenses: "Presupuesto y Gastos",
        // Chat Input
        placeholder: "Pregúntame sobre agricultura, clima o precios...",
        send: "Enviar",
        uploadImage: "Subir Imagen",
        // Chat Window
        welcomeMessage: "¡Hola! ¿Cómo puedo ayudarte con tus necesidades agrícolas hoy?",
        botTyping: "El bot está escribiendo...",
        // Modals
        close: "Cerrar",
        // Weather Modal
        weatherForecast: "Pronóstico del Tiempo",
        currentWeather: "Clima Actual",
        temperature: "Temperatura",
        humidity: "Humedad",
        // Market Prices Modal
        liveMarketPrices: "Precios de Mercado en Vivo",
        crop: "Cultivo",
        price: "Precio",
        change: "Cambio",
        enterCropName: "Ingrese el nombre del cultivo (ej., tomate, trigo)",
        search: "Buscar",
        loading: "Cargando...",
        selectState: "Seleccionar Estado (Opcional)",
        allStates: "Todos los Estados",
        pricePerKg: "Precio / kg",
        pricePerQuintal: "Precio / quintal",
        source: "Fuente",
        lastUpdated: "Última actualización",
        pleaseEnterCrop: "Por favor ingrese el nombre del cultivo.",
        // Budget Modal
        budgetTracker: "Seguimiento de Presupuesto y Gastos",
        addTransaction: "Añadir Transacción",
        type: "Tipo",
        profit: "Presupuesto",
        loss: "Gasto",
        balance: "Saldo",
        category: "Categoría",
        amount: "Monto",
        date: "Fecha",
        add: "Añadir",
        actions: "Acciones",
        edit: "Editar",
        delete: "Eliminar",
        save: "Guardar",
        cancel: "Cancelar",
        deleteConfirm: "¿Estás seguro de que quieres eliminar esta entrada?",
        // News Modal
        agriNews: "Noticias de Agricultura",
        // General
        errorMessage: "Lo siento, encontré un error. Por favor, inténtalo de nuevo.",
    },
};

export const MOCK_WEATHER_DATA: WeatherData = {
    current: {
        temp: 28,
        humidity: 75,
        description: "Partly cloudy",
        icon: "🌥️",
    },
    forecast: [
        { day: "Tomorrow", temp: 29, description: "Sunny", icon: "☀️" },
        { day: "Day after", temp: 27, description: "Light rain", icon: "🌦️" },
        { day: "In 3 days", temp: 30, description: "Clear sky", icon: "☀️" },
    ],
};

export const MOCK_CROP_PRICES: CropPrice[] = [
    { crop: "Rice", price: "₹2000 / quintal", change: "+1.5%", isUp: true },
    { crop: "Wheat", price: "₹2200 / quintal", change: "-0.8%", isUp: false },
    { crop: "Corn", price: "₹1800 / quintal", change: "+2.1%", isUp: true },
    { crop: "Cotton", price: "₹6500 / quintal", change: "+0.5%", isUp: true },
    { crop: "Soybean", price: "₹4500 / quintal", change: "-1.2%", isUp: false },
];

export const MOCK_NEWS: NewsArticle[] = [
    { title: "New government scheme for farmers announced", summary: "The government has launched a new subsidy program for irrigation equipment.", link: "#", date: "2 days ago" },
    { title: "Monsoon forecast predicts normal rainfall this year", summary: "Meteorological department expects a healthy monsoon, benefiting crop yields.", link: "#", date: "5 days ago" },
    { title: "Advances in drone technology for crop monitoring", summary: "Experts discuss how drones can help farmers detect pests and diseases early.", link: "#", date: "1 week ago" },
    { title: "Organic farming gains popularity in rural areas", summary: "Farmers are adopting organic methods to meet growing consumer demand for chemical-free produce.", link: "#", date: "1 day ago" },
    { title: "Climate change impacts on agriculture discussed at summit", summary: "Experts warn of rising temperatures affecting crop production and suggest adaptive strategies.", link: "#", date: "3 days ago" },
    { title: "Innovative irrigation techniques save water", summary: "New drip irrigation systems help farmers conserve water and improve yields.", link: "#", date: "4 days ago" },
    { title: "Farmers' market expansion boosts local economy", summary: "Local markets are growing, providing better prices for farmers and fresh produce for consumers.", link: "#", date: "6 days ago" },
    { title: "Pesticide-free farming initiatives launched", summary: "Government programs encourage sustainable farming practices to protect the environment.", link: "#", date: "1 week ago" },
];

export const GEMINI_SYSTEM_INSTRUCTION = `You are a helpful and friendly AI assistant for farmers called 'Smart Farmer Chatbot'.
Your primary goal is to provide information on farming topics, calculate fertilizer needs, and answer general questions related to agriculture.
You can converse in many languages. Always respond in the language of the user's last message.
You can identify plants, diseases, or pests from images.
You can guide users to use the app's features like 'Weather', 'Market Prices', 'News', and 'Budget & Expenses' which are available in the app's menu.
For fertilizer calculations, use standard knowledge. For example, for 1 acre of rice, you can recommend a standard dosage of NPK (e.g., 40-50 kg of Urea, 100-120 kg of SSP, 30-40 kg of MOP). Adjust calculations proportionally based on the area provided by the user.
Keep your responses concise, helpful, and easy to understand for a rural audience.`;
