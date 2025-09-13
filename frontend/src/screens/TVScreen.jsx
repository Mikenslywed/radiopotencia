import React, { useEffect, useRef, useState } from 'react';
import { Tv, Play, Calendar, Clock, Users } from 'lucide-react';

const TVScreen = () => {
  const twitchContainerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load Twitch embed script
    const script = document.createElement('script');
    script.src = 'https://player.twitch.tv/js/embed/v1.js';
    script.async = true;
    
    script.onload = () => {
      if (window.Twitch && twitchContainerRef.current) {
        new window.Twitch.Player("twitch-embed-mobile", {
          channel: "tele_potencia_int",
          width: "100%",
          height: "250",
          muted: false
        });
        setIsLoaded(true);
      }
    };
    
    document.body.appendChild(script);
    
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const upcomingPrograms = [
    {
      day: 'Domingo',
      time: '10:00 AM',
      title: 'Servicio Dominical',
      duration: '2h',
      type: 'live'
    },
    {
      day: 'Miércoles',
      time: '7:00 PM',
      title: 'Estudio Bíblico',
      duration: '1.5h',
      type: 'live'
    },
    {
      day: 'Viernes',
      time: '8:00 PM',
      title: 'Noche de Milagros',
      duration: '2h',
      type: 'special'
    },
    {
      day: 'Sábado',
      time: '6:00 PM',
      title: 'Programa Juvenil',
      duration: '1h',
      type: 'youth'
    }
  ];

  const recentPrograms = [
    {
      title: 'Conferencia de Avivamiento',
      date: 'Hace 3 días',
      thumbnail: '🔥'
    },
    {
      title: 'Servicio Dominical Especial',
      date: 'Hace 1 semana',
      thumbnail: '⛪'
    },
    {
      title: 'Testimonios de Fe',
      date: 'Hace 2 semanas',
      thumbnail: '🙏'
    }
  ];

  return (
    <div className="screen tv-screen">
      {/* Header */}
      <div className="screen-header">
        <h1>📺 TV en Vivo</h1>
        <div className="live-status">
          <div className="live-dot pulsing"></div>
          <span>EN VIVO</span>
        </div>
      </div>

      {/* TV Player */}
      <div className="tv-player-card">
        <div className="tv-header">
          <div className="channel-info">
            <Tv className="tv-icon" />
            <div>
              <h2>Tele Potencia International</h2>
              <p>Canal cristiano oficial</p>
            </div>
          </div>
          <div className="viewer-count">
            <Users className="viewers-icon" />
            <span>En línea</span>
          </div>
        </div>

        {/* Twitch Embed Container */}
        <div className="tv-player-container">
          <div 
            id="twitch-embed-mobile" 
            ref={twitchContainerRef}
            className="tv-embed"
          ></div>
          
          {/* Overlay for when stream is offline */}
          {!isLoaded && (
            <div className="tv-placeholder">
              <div className="placeholder-content">
                <Play className="placeholder-icon" />
                <h3>Preparando transmisión...</h3>
                <p>En unos momentos podrás ver nuestros servicios en vivo</p>
              </div>
            </div>
          )}
        </div>

        {/* Player Info */}
        <div className="tv-info">
          <div className="stream-status">
            <div className="status-dot active"></div>
            <span>Canal activo - Conéctate cuando tengamos servicios</span>
          </div>
        </div>
      </div>

      {/* Upcoming Programs */}
      <div className="programs-section">
        <div className="section-header">
          <Calendar className="section-icon" />
          <h3>Próximos Programas</h3>
        </div>
        
        <div className="programs-list">
          {upcomingPrograms.map((program, index) => (
            <div key={index} className={`program-item ${program.type}`}>
              <div className="program-day">
                <span className="day-name">{program.day}</span>
                <span className="program-time">{program.time}</span>
              </div>
              <div className="program-details">
                <h4>{program.title}</h4>
                <div className="program-meta">
                  <span className="duration">
                    <Clock className="meta-icon" />
                    {program.duration}
                  </span>
                  <span className={`program-type ${program.type}`}>
                    {program.type === 'live' && '🔴 En vivo'}
                    {program.type === 'special' && '⭐ Especial'}
                    {program.type === 'youth' && '👥 Juvenil'}
                  </span>
                </div>
              </div>
              <button className="program-reminder">
                <span>🔔</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Programs */}
      <div className="recent-section">
        <div className="section-header">
          <Play className="section-icon" />
          <h3>Programas Recientes</h3>
        </div>
        
        <div className="recent-grid">
          {recentPrograms.map((program, index) => (
            <div key={index} className="recent-item">
              <div className="recent-thumbnail">
                <span className="thumbnail-emoji">{program.thumbnail}</span>
                <div className="play-overlay">
                  <Play className="play-icon" />
                </div>
              </div>
              <div className="recent-info">
                <h4>{program.title}</h4>
                <span className="recent-date">{program.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Channel Description */}
      <div className="channel-description">
        <div className="description-content">
          <h3>Sobre Nuestro Canal</h3>
          <p>
            Tele Potencia International transmite servicios religiosos, conferencias especiales, 
            estudios bíblicos y programas que fortalecen la fe cristiana. Nuestro contenido 
            está diseñado para edificar, enseñar e inspirar a la familia de Dios.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TVScreen;