import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Clock, Mic, Music } from 'lucide-react';

const RadioScreen = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const [currentTime, setCurrentTime] = useState(new Date());
  const audioRef = useRef(null);

  const radioStreamUrl = 'https://stream.zeno.fm/7ugcxn7uk2zuv';

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
  };

  const schedule = [
    { time: '06:00-08:00', program: 'Despertando en Fe', host: 'Radio Tele Potencia' },
    { time: '08:00-10:00', program: 'Música Cristiana', host: 'Radio Automática' },
    { time: '10:00-12:00', program: 'Estudio Bíblico', host: 'Radio Tele Potencia' },
    { time: '12:00-14:00', program: 'Alabanza al Mediodía', host: 'Coro Internacional' },
    { time: '14:00-16:00', program: 'Testimonios de Fe', host: 'Hermanos en Cristo' },
    { time: '16:00-18:00', program: 'Música Juvenil', host: 'DJ Cristiano' },
    { time: '18:00-20:00', program: 'Palabra de Esperanza', host: 'Radio Tele Potencia' },
    { time: '20:00-22:00', program: 'Noche de Adoración', host: 'Ministerio Musical' },
    { time: '22:00-06:00', program: 'Música Nocturna', host: 'Radio Automática' }
  ];

  const getCurrentProgram = () => {
    const now = currentTime.getHours();
    if (now >= 6 && now < 8) return schedule[0];
    if (now >= 8 && now < 10) return schedule[1];
    if (now >= 10 && now < 12) return schedule[2];
    if (now >= 12 && now < 14) return schedule[3];
    if (now >= 14 && now < 16) return schedule[4];
    if (now >= 16 && now < 18) return schedule[5];
    if (now >= 18 && now < 20) return schedule[6];
    if (now >= 20 && now < 22) return schedule[7];
    return schedule[8];
  };

  const currentProgram = getCurrentProgram();

  return (
    <div className="screen radio-screen">
      {/* Header */}
      <div className="screen-header">
        <h1>📻 Radio en Vivo</h1>
        <div className="live-status">
          <div className="live-dot pulsing"></div>
          <span>EN VIVO</span>
        </div>
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={radioStreamUrl}
        preload="none"
        onLoadStart={() => setIsPlaying(false)}
        onCanPlay={() => console.log('Stream ready')}
      />

      {/* Player Card */}
      <div className="player-card">
        <div className="player-header">
          <div className="station-info">
            <h2>Radio Tele Potencia International</h2>
            <p>Transmisión en directo desde el estudio</p>
          </div>
          <div className="current-time">
            {currentTime.toLocaleTimeString('es-ES', { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </div>
        </div>

        {/* Current Program */}
        <div className="current-program">
          <div className="program-icon">
            <Mic className="mic-icon" />
          </div>
          <div className="program-info">
            <h3>{currentProgram.program}</h3>
            <p>{currentProgram.host}</p>
            <span className="program-time">{currentProgram.time}</span>
          </div>
        </div>

        {/* Player Controls */}
        <div className="player-controls">
          <button
            className={`play-btn ${isPlaying ? 'playing' : ''}`}
            onClick={togglePlay}
          >
            {isPlaying ? (
              <Pause className="control-icon" />
            ) : (
              <Play className="control-icon" />
            )}
          </button>
          
          <div className="volume-control">
            <Volume2 className="volume-icon" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
            <span className="volume-text">{volume}%</span>
          </div>
        </div>

        {/* Status */}
        <div className="player-status">
          <div className={`status-indicator ${isPlaying ? 'active' : ''}`}>
            <div className="status-dot"></div>
            <span>{isPlaying ? 'Reproduciendo' : 'Pausado'}</span>
          </div>
          <div className="stream-quality">
            <span>128 kbps</span>
          </div>
        </div>
      </div>

      {/* Program Schedule */}
      <div className="schedule-section">
        <div className="section-header">
          <Clock className="section-icon" />
          <h3>Programación de Hoy</h3>
        </div>
        
        <div className="schedule-list">
          {schedule.map((item, index) => (
            <div 
              key={index} 
              className={`schedule-item ${item === currentProgram ? 'current' : ''}`}
            >
              <div className="schedule-time">
                {item.time}
              </div>
              <div className="schedule-content">
                <h4>{item.program}</h4>
                <p>{item.host}</p>
              </div>
              {item === currentProgram && (
                <div className="now-playing">
                  <Music className="now-icon" />
                  <span>Ahora</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RadioScreen;