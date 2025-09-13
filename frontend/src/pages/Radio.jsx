import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Clock, Radio, Mic, Music } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const RadioPage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(70);
  const audioRef = useRef(null);

  const radioStreamUrl = 'https://stream.zeno.fm/7ugcxn7uk2zuv';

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
    { time: '06:00 - 08:00', program: 'Despertando en Fe', host: 'Radio Tele Potencia', description: 'Comienza tu día con música inspiradora y reflexiones bíblicas' },
    { time: '08:00 - 10:00', program: 'Música Cristiana', host: 'Radio Tele Potencia', description: 'Los mejores éxitos de música cristiana contemporánea' },
    { time: '10:00 - 12:00', program: 'Estudio Bíblico', host: 'Radio Tele Potencia', description: 'Profundizando en la Palabra de Dios' },
    { time: '12:00 - 14:00', program: 'Alabanza al Mediodía', host: 'Coro Internacional', description: 'Himnos tradicionales y alabanzas modernas' },
    { time: '14:00 - 16:00', program: 'Testimonios de Fe', host: 'Hermanos en Cristo', description: 'Historias reales de transformación y milagros' },
    { time: '16:00 - 18:00', program: 'Música Juvenil', host: 'DJ Cristiano', description: 'Música cristiana para los jóvenes de hoy' },
    { time: '18:00 - 20:00', program: 'Palabra de Esperanza', host: 'Radio Tele Potencia', description: 'Mensajes de aliento y fortaleza espiritual' },
    { time: '20:00 - 22:00', program: 'Noche de Adoración', host: 'Ministerio de Música', description: 'Tiempo especial de adoración y alabanza' },
    { time: '22:00 - 06:00', program: 'Música Nocturna', host: 'Radio Automática', description: 'Música suave y oraciones para descansar en paz' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-4 rounded-full shadow-lg">
              <Radio className="h-12 w-12 text-yellow-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Radio en Vivo
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Escucha nuestra programación cristiana las 24 horas del día. 
            Música inspiradora, predicaciones y contenido que fortalece tu fe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Radio Player */}
          <div className="lg:col-span-2">
            <Card className="bg-white shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-3 text-xl">
                  <Radio className="h-6 w-6 text-yellow-400" />
                  <span>Radio Tele Potencia International</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                {/* Audio Element */}
                <audio
                  ref={audioRef}
                  src={radioStreamUrl}
                  preload="none"
                  onLoadStart={() => setIsPlaying(false)}
                  onCanPlay={() => console.log('Stream ready')}
                />

                {/* Player Controls */}
                <div className="flex flex-col items-center space-y-6">
                  <div className="text-center space-y-2">
                    <h3 className="text-2xl font-semibold text-gray-900">
                      {isPlaying ? 'Transmitiendo en Vivo' : 'Listo para Reproducir'}
                    </h3>
                    <p className="text-gray-600">
                      {isPlaying ? 'Disfruta nuestra programación cristiana' : 'Haz clic en play para comenzar'}
                    </p>
                  </div>

                  {/* Play/Pause Button */}
                  <Button
                    onClick={togglePlay}
                    size="lg"
                    className={`w-20 h-20 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 ${
                      isPlaying 
                        ? 'bg-red-500 hover:bg-red-600' 
                        : 'bg-green-500 hover:bg-green-600'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="h-10 w-10 text-white" />
                    ) : (
                      <Play className="h-10 w-10 text-white ml-1" />
                    )}
                  </Button>

                  {/* Volume Control */}
                  <div className="flex items-center space-x-4 w-full max-w-md">
                    <Volume2 className="h-5 w-5 text-gray-600" />
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    />
                    <span className="text-sm text-gray-600 min-w-[3rem]">{volume}%</span>
                  </div>

                  {/* Status Indicator */}
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-red-500 animate-pulse' : 'bg-gray-400'}`}></div>
                    <span className="text-sm text-gray-600">
                      {isPlaying ? 'EN VIVO' : 'DESCONECTADO'}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Program Information */}
          <div className="space-y-6">
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-blue-50">
                <CardTitle className="flex items-center space-x-2 text-blue-900">
                  <Mic className="h-5 w-5" />
                  <span>Ahora al Aire</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-gray-900">Música Cristiana</h3>
                  <p className="text-gray-600">Radio Tele Potencia</p>
                  <div className="flex items-center justify-center space-x-2 mt-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-500">24/7</span>
                  </div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <Music className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-700">
                    Disfruta de la mejor música cristiana internacional
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-yellow-50">
                <CardTitle className="text-yellow-800">Información de la Radio</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-900">Frecuencia:</span>
                  <span className="text-gray-600 ml-2">Online Digital</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Calidad:</span>
                  <span className="text-gray-600 ml-2">128 kbps</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Programación:</span>
                  <span className="text-gray-600 ml-2">24 horas</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Género:</span>
                  <span className="text-gray-600 ml-2">Cristiana</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Schedule Section */}
        <div className="mt-12">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
              <CardTitle className="flex items-center space-x-2 text-xl">
                <Clock className="h-6 w-6 text-yellow-400" />
                <span>Horario de Programación</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
                {schedule.map((item, index) => (
                  <div key={index} className="p-6 border-b border-r border-gray-100 hover:bg-blue-50 transition-colors duration-200">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-blue-600" />
                        <span className="font-semibold text-blue-900">{item.time}</span>
                      </div>
                      <h4 className="font-semibold text-gray-900">{item.program}</h4>
                      <p className="text-sm text-gray-600">{item.host}</p>
                      <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #1e40af;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #1e40af;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};

export default RadioPage;