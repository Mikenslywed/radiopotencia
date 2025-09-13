import React, { useEffect, useRef } from 'react';
import { Tv, Play, Users, Calendar, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const TVPage = () => {
  const twitchContainerRef = useRef(null);

  useEffect(() => {
    // Load Twitch embed script
    const script = document.createElement('script');
    script.src = 'https://player.twitch.tv/js/embed/v1.js';
    script.async = true;
    
    script.onload = () => {
      if (window.Twitch && twitchContainerRef.current) {
        new window.Twitch.Player("twitch-embed", {
          channel: "tele_potencia_int",
          width: "100%",
          height: "400"
        });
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
      time: 'Domingo 10:00 AM',
      title: 'Servicio Dominical',
      description: 'Culto principal con predicación, alabanza y adoración en vivo',
      duration: '2 horas'
    },
    {
      time: 'Miércoles 7:00 PM',
      title: 'Estudio Bíblico',
      description: 'Profundizando en la Palabra de Dios con enseñanza expositiva',
      duration: '1.5 horas'
    },
    {
      time: 'Viernes 8:00 PM',
      title: 'Noche de Milagros',
      description: 'Servicio especial de oración, sanidad y testimonios',
      duration: '2 horas'
    },
    {
      time: 'Sábado 6:00 PM',
      title: 'Programa Juvenil',
      description: 'Contenido especial para jóvenes con música y enseñanza',
      duration: '1 hora'
    }
  ];

  const pastPrograms = [
    {
      title: 'Conferencia de Avivamiento 2024',
      date: 'Enero 2024',
      description: 'Serie especial de conferencias con invitados internacionales'
    },
    {
      title: 'Semana Santa Especial',
      date: 'Marzo 2024',
      description: 'Programación especial durante la Semana Santa'
    },
    {
      title: 'Cruzada de Fe y Milagros',
      date: 'Febrero 2024',
      description: 'Evento evangelístico con testimonios poderosos'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-4 rounded-full shadow-lg">
              <Tv className="h-12 w-12 text-yellow-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Televisión en Vivo
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Únete a nuestras transmisiones en vivo. Servicios, conferencias, 
            estudios bíblicos y programas especiales que edifican tu fe.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main TV Player */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="bg-white shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-3 text-xl">
                  <Tv className="h-6 w-6 text-yellow-400" />
                  <span>Tele Potencia International</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {/* Twitch Embed Container */}
                <div className="relative bg-black rounded-b-lg overflow-hidden">
                  <div 
                    id="twitch-embed" 
                    ref={twitchContainerRef}
                    className="w-full h-96 md:h-[500px]"
                  ></div>
                  
                  {/* Overlay for when stream is offline */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 flex items-center justify-center text-white opacity-0 hover:opacity-95 transition-opacity duration-300">
                    <div className="text-center space-y-4">
                      <Play className="h-16 w-16 mx-auto text-yellow-400" />
                      <h3 className="text-2xl font-semibold">Transmisión en Vivo</h3>
                      <p className="text-blue-100">
                        Cuando estemos en vivo, podrás ver nuestros servicios aquí
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Program Description */}
            <Card className="bg-white shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-blue-900">Sobre Nuestras Transmisiones</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Tele Potencia International transmite servicios religiosos, conferencias especiales, 
                  estudios bíblicos y programas que fortalecen la fe cristiana. Nuestro contenido 
                  está diseñado para edificar, enseñar e inspirar a la familia de Dios.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Comunidad</h4>
                    <p className="text-sm text-gray-600">Miles de hermanos conectados</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Programación</h4>
                    <p className="text-sm text-gray-600">Servicios regulares y especiales</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900">Horarios</h4>
                    <p className="text-sm text-gray-600">Transmisiones programadas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Live Status */}
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-green-50">
                <CardTitle className="flex items-center space-x-2 text-green-800">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Estado de Transmisión</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 text-center">
                <div className="space-y-3">
                  <Tv className="h-12 w-12 text-green-600 mx-auto" />
                  <h3 className="text-lg font-semibold text-gray-900">Canal Activo</h3>
                  <p className="text-sm text-gray-600">
                    Conéctate cuando tengamos servicios programados
                  </p>
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <p className="text-xs text-yellow-800">
                      💡 Revisa nuestros horarios de programación
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Programs */}
            <Card className="bg-white shadow-lg border-0">
              <CardHeader className="bg-blue-50">
                <CardTitle className="text-blue-900">Próximos Programas</CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {upcomingPrograms.map((program, index) => (
                    <div key={index} className="border-l-4 border-yellow-400 pl-4 py-2">
                      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-1">
                        <Clock className="h-3 w-3" />
                        <span>{program.time}</span>
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">{program.duration}</span>
                      </div>
                      <h4 className="font-semibold text-gray-900 text-sm">{program.title}</h4>
                      <p className="text-xs text-gray-600 leading-relaxed">{program.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Past Programs Section */}
        <div className="mt-12">
          <Card className="bg-white shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
              <CardTitle className="flex items-center space-x-2 text-xl">
                <Calendar className="h-6 w-6 text-yellow-400" />
                <span>Programas Destacados</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pastPrograms.map((program, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-lg hover:shadow-md transition-shadow duration-200">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-sm text-blue-600 font-medium">{program.date}</span>
                      </div>
                      <h3 className="font-bold text-gray-900">{program.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{program.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-8">
                <p className="text-gray-600 text-sm">
                  💝 Mantente conectado para no perderte nuestros servicios especiales
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TVPage;