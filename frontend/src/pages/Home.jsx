import React from 'react';
import { Link } from 'react-router-dom';
import { Radio, Tv, Play, Heart, Globe, Users, Star } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

const Home = () => {
  const features = [
    {
      icon: Radio,
      title: 'Radio 24/7',
      description: 'Música cristiana, predicaciones y programas inspiradores las 24 horas del día.',
    },
    {
      icon: Tv,
      title: 'Televisión en Vivo',
      description: 'Transmisiones en vivo, servicios dominicales y programas especiales.',
    },
    {
      icon: Globe,
      title: 'Alcance Internacional',
      description: 'Llegando a todas las naciones con el mensaje de esperanza y fe.',
    },
    {
      icon: Users,
      title: 'Comunidad Cristiana',
      description: 'Únete a nuestra familia de fe y comparte experiencias espirituales.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Bienvenidos a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-300">
                  Radio Tele Potencia
                </span>
              </h1>
              <h2 className="text-xl md:text-2xl text-blue-100 font-medium">
                International
              </h2>
            </div>
            
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Llevando luz y esperanza al mundo a través de la música, la palabra y la comunicación cristiana.
              Únete a nuestra misión de compartir el amor de Cristo con todas las naciones.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link to="/radio">
                <Button 
                  size="lg" 
                  className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <Radio className="mr-3 h-6 w-6" />
                  Escuchar Radio en Vivo
                </Button>
              </Link>
              
              <Link to="/tv">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-blue-900 font-semibold px-8 py-4 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                >
                  <Tv className="mr-3 h-6 w-6" />
                  Ver TV en Vivo
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 opacity-20">
          <Star className="h-12 w-12 text-yellow-400 animate-pulse" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-20">
          <Heart className="h-16 w-16 text-yellow-400 animate-pulse" style={{animationDelay: '1s'}} />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Nuestra Misión Cristiana
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Compartimos el mensaje de Cristo a través de múltiples plataformas, 
              alcanzando corazones en todo el mundo con amor y esperanza.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
                >
                  <CardContent className="p-8 text-center space-y-4">
                    <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-4 rounded-full w-fit mx-auto group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Únete a Nuestra Comunidad de Fe
            </h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              Descubre cómo Dios está trabajando en nuestro ministerio y sé parte 
              de esta gran familia que impacta vidas alrededor del mundo.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/mision">
              <Button 
                size="lg"
                className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Heart className="mr-3 h-5 w-5" />
                Conoce Nuestra Misión
              </Button>
            </Link>
            
            <Link to="/noticias">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-blue-900 font-semibold px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Globe className="mr-3 h-5 w-5" />
                Noticias Cristianas
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;