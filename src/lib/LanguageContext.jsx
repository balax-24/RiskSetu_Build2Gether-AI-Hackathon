import React, { createContext, useContext, useState, useEffect } from "react";

const translations = {
  English: {
    dashboard: "Dashboard",
    home: "Home",
    patients: "Patients",
    screening: "Start Screening",
    analytics: "Analytics",
    map: "Map",
    settings: "Settings",
    services: "Services",
    welcome: "Welcome to RiskSetu",
    language: "Language",
    darkMode: "Dark Mode",
    notifications: "Notifications",
  },
  தமிழ்: {
    dashboard: "முகப்பு",
    home: "முகப்பு",
    patients: "நோயாளிகள்",
    screening: "பரிசோதனை",
    analytics: "பகுப்பாய்வு",
    map: "வரைபடம்",
    settings: "அமைப்புகள்",
    services: "சேவைகள்",
    welcome: "RiskSetu க்கு நல்வரவு",
    language: "மொழி",
    darkMode: "இருண்ட பயன்முறை",
    notifications: "அறிவிப்புகள்",
  },
  हिन्दी: {
    dashboard: "डैशबोर्ड",
    home: "होम",
    patients: "मरीज",
    screening: "स्क्रीनिंग शुरू करें",
    analytics: "एनालिटिक्स",
    map: "नक्शा",
    settings: "सेटिंग्स",
    services: "सेवाएं",
    welcome: "RiskSetu में आपका स्वागत है",
    language: "भाषा",
    darkMode: "डार्क मोड",
    notifications: "सूचनाएं",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    localStorage.getItem("risksetu_lang") || "English"
  );

  useEffect(() => {
    localStorage.setItem("risksetu_lang", language);
  }, [language]);

  const t = (key) => {
    return translations[language]?.[key] || translations["English"][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
