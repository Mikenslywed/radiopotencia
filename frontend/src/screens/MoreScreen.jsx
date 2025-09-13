import React, { useState } from 'react';
import { Heart, Eye, Globe, Phone, Mail, Share, Info, Settings, Moon, Sun } from 'lucide-react';

const MoreScreen = () => {
  const [showMission, setShowMission] = useState(false);
  const [showVision, setShowVision] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const menuItems = [
    {
      icon: Heart,
      title: 'Nuestra Misión',
      description: 'Conoce nuestro propósito',
      action: () => setShowMission(true),
      color: '#FFD700'
    },
    {
      icon: Eye,
      title: 'Nuestra Visión',
      description: 'Hacia dónde vamos',
      action: () => setShowVision(true),
      color: '#FFD700'
    },
    {
      icon: Phone,
      title: 'Contacto',
      description: 'Ponte en contacto con nosotros',
      action: () => window.open('tel:+15551234567'),
      color: '#0A1D37'
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'info@radiotelePotencia.org',
      action: () => window.open('mailto:info@radiotelePotencia.org'),
      color: '#0A1D37'
    },
    {
      icon: Share,
      title: 'Compartir App',
      description: 'Invita a otros a descargar',
      action: () => {
        if (navigator.share) {
          navigator.share({
            title: 'Radio Tele Potencia International',
            text: 'Descarga la app de Radio Tele Potencia International',
            url: window.location.href
          });
        }
      },
      color: '#0A1D37'
    },
    {
      icon: Info,
      title: 'Acerca de',
      description: 'Versión 1.0.0',
      action: () => {},
      color: '#0A1D37'
    }
  ];

  if (showMission) {
    return (
      <div className="screen more-screen mission-view">
        <div className="content-header">
          <button 
            className="back-btn"
            onClick={() => setShowMission(false)}
          >
            ← Volver
          </button>
          <h1>Nuestra Misión</h1>
        </div>

        <div className="content-body">
          <div className="mission-card">
            <div className="mission-icon">
              <Heart className="heart-icon large" />
            </div>
            <div className="mission-content">
              <h2>Compartir el mensaje de esperanza y fe en Jesucristo</h2>
              <p>
                A través de la radio y televisión online, alcanzando a todas las naciones con 
                el poder transformador del evangelio.
              </p>
              <p>
                Nos dedicamos a proclamar la Palabra de Dios con fidelidad, ofrecer contenido 
                que edifique la fe de los creyentes, y ser un faro de luz en un mundo que 
                necesita conocer el amor de Cristo.
              </p>
              <div className="bible-verse">
                <blockquote>
                  "Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo"
                </blockquote>
                <cite>Mateo 28:19</cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (showVision) {
    return (
      <div className="screen more-screen vision-view">
        <div className="content-header">
          <button 
            className="back-btn"
            onClick={() => setShowVision(false)}
          >
            ← Volver
          </button>
          <h1>Nuestra Visión</h1>
        </div>

        <div className="content-body">
          <div className="vision-card">
            <div className="vision-icon">
              <Eye className="eye-icon large" />
            </div>
            <div className="vision-content">
              <h2>Ser un medio cristiano de referencia internacional</h2>
              <p>
                Impactando vidas con la palabra de Dios y la música inspiradora, siendo 
                instrumentos en las manos del Señor para Su gloria.
              </p>
              <p>
                Aspiramos a ser una plataforma que conecte corazones con Cristo, que forme 
                discípulos comprometidos, y que sea reconocida por su excelencia en 
                la comunicación del mensaje cristiano.
              </p>
              <div className="bible-verse">
                <blockquote>
                  "Vosotros sois la luz del mundo; una ciudad asentada sobre un monte no se puede esconder."
                </blockquote>
                <cite>Mateo 5:14</cite>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen more-screen">
      {/* Header */}
      <div className="screen-header">
        <h1>➕ Más</h1>
        <p>Información y configuración</p>
      </div>

      {/* Profile Section */}
      <div className="profile-section">
        <div className="profile-card">
          <div className="profile-logo">
            <div className="logo-circle">
              <Globe className="globe-icon" />
            </div>
          </div>
          <div className="profile-info">
            <h2>Radio Tele Potencia</h2>
            <p>International</p>
            <span className="profile-tagline">Luz y esperanza al mundo</span>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="menu-section">
        <div className="menu-list">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                className="menu-item"
                onClick={item.action}
              >
                <div className="menu-icon" style={{ color: item.color }}>
                  <Icon className="icon" />
                </div>
                <div className="menu-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="menu-arrow">→</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Settings */}
      <div className="settings-section">
        <div className="section-header">
          <Settings className="section-icon" />
          <h3>Configuración</h3>
        </div>
        
        <div className="settings-list">
          <div className="setting-item">
            <div className="setting-info">
              <div className="setting-icon">
                {darkMode ? <Moon className="icon" /> : <Sun className="icon" />}
              </div>
              <div>
                <h4>Modo Oscuro</h4>
                <p>Cambiar tema de la aplicación</p>
              </div>
            </div>
            <button
              className={`toggle-switch ${darkMode ? 'active' : ''}`}
              onClick={() => setDarkMode(!darkMode)}
            >
              <div className="toggle-thumb"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="values-section">
        <div className="section-header">
          <Heart className="section-icon" />
          <h3>Nuestros Valores</h3>
        </div>
        
        <div className="values-grid">
          <div className="value-item">
            <span className="value-emoji">❤️</span>
            <span>Amor de Cristo</span>
          </div>
          <div className="value-item">
            <span className="value-emoji">🌍</span>
            <span>Alcance Global</span>
          </div>
          <div className="value-item">
            <span className="value-emoji">👥</span>
            <span>Unidad en Fe</span>
          </div>
          <div className="value-item">
            <span className="value-emoji">📖</span>
            <span>Palabra de Dios</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="app-footer">
        <div className="footer-content">
          <p>© 2024 Radio Tele Potencia International</p>
          <p>Todos los derechos reservados</p>
          <span className="footer-verse">
            "Llevando el mensaje de Cristo a todas las naciones"
          </span>
        </div>
      </div>
    </div>
  );
};

export default MoreScreen;