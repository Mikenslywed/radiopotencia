import React from 'react';
import { Radio, Tv, Heart, Star } from 'lucide-react';

const HomeScreen = ({ setActiveTab }) => {
  return (
    <div className="screen home-screen">
      {/* Header */}
      <div className="header">
        <div className="logo-container">
          <div className="logo-icon">
            <Radio className="logo-radio" />
          </div>
          <div className="logo-text">
            <h1>Radio Tele Potencia</h1>
            <p>International</p>
          </div>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="welcome-section">
        <div className="welcome-card">
          <div className="welcome-icon">
            <Heart className="heart-icon" />
          </div>
          <h2>Bienvenidos a Radio Tele Potencia International</h2>
          <p>Luz y esperanza al mundo</p>
        </div>
      </div>

      {/* Main Action Buttons */}
      <div className="action-buttons">
        <button 
          className="action-btn radio-btn"
          onClick={() => setActiveTab('radio')}
        >
          <Radio className="action-icon" />
          <div className="action-text">
            <h3>🎧 Escuchar Radio en Vivo</h3>
            <p>Música cristiana y predicaciones 24/7</p>
          </div>
          <div className="live-indicator">
            <div className="live-dot"></div>
            <span>EN VIVO</span>
          </div>
        </button>

        <button 
          className="action-btn tv-btn"
          onClick={() => setActiveTab('tv')}
        >
          <Tv className="action-icon" />
          <div className="action-text">
            <h3>📺 Ver TV en Vivo</h3>
            <p>Servicios y programas especiales</p>
          </div>
          <div className="live-indicator">
            <div className="live-dot"></div>
            <span>EN VIVO</span>
          </div>
        </button>
      </div>

      {/* Quick Access */}
      <div className="quick-access">
        <h3>Acceso Rápido</h3>
        <div className="quick-grid">
          <button 
            className="quick-btn"
            onClick={() => setActiveTab('news')}
          >
            <div className="quick-icon">📰</div>
            <span>Noticias</span>
          </button>
          
          <button 
            className="quick-btn"
            onClick={() => setActiveTab('more')}
          >
            <div className="quick-icon">📖</div>
            <span>Misión</span>
          </button>
          
          <button className="quick-btn">
            <div className="quick-icon">🙏</div>
            <span>Oración</span>
          </button>
          
          <button className="quick-btn">
            <div className="quick-icon">💬</div>
            <span>Contacto</span>
          </button>
        </div>
      </div>

      {/* Daily Verse */}
      <div className="daily-verse">
        <div className="verse-header">
          <Star className="verse-star" />
          <span>Versículo del Día</span>
        </div>
        <blockquote>
          "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna."
        </blockquote>
        <cite>Juan 3:16</cite>
      </div>
    </div>
  );
};

export default HomeScreen;