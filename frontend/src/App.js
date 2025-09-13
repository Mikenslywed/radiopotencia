import React, { useState, useEffect } from "react";
import "./App.css";
import { Home, Radio, Tv, BookOpen, MoreHorizontal } from 'lucide-react';

// Import components
import HomeScreen from "./screens/HomeScreen";
import RadioScreen from "./screens/RadioScreen";
import TVScreen from "./screens/TVScreen";
import NewsScreen from "./screens/NewsScreen";
import MoreScreen from "./screens/MoreScreen";

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const tabs = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'radio', label: 'Radio', icon: Radio },
    { id: 'tv', label: 'TV', icon: Tv },
    { id: 'news', label: 'Noticias', icon: BookOpen },
    { id: 'more', label: 'Más', icon: MoreHorizontal },
  ];

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen setActiveTab={setActiveTab} />;
      case 'radio':
        return <RadioScreen />;
      case 'tv':
        return <TVScreen />;
      case 'news':
        return <NewsScreen />;
      case 'more':
        return <MoreScreen />;
      default:
        return <HomeScreen setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app">
      {/* Offline Banner */}
      {!isOnline && (
        <div className="offline-banner">
          <span>📶 Sin conexión a internet</span>
        </div>
      )}

      {/* Main Screen */}
      <main className="main-screen">
        {renderScreen()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`nav-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon className="nav-icon" />
              <span className="nav-label">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export default App;