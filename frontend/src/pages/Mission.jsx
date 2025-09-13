import React from 'react';
import { Heart, Globe, Users, Star, Target, Eye, BookOpen, Hands } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';

const Mission = () => {
  const values = [
    {
      icon: Heart,
      title: 'Amor de Cristo',
      description: 'Compartir el amor incondicional de Jesucristo con cada persona que alcanzamos.'
    },
    {
      icon: Globe,
      title: 'Alcance Global',
      description: 'Llevar el mensaje del evangelio a todas las naciones sin distinción.'
    },
    {
      icon: Users,
      title: 'Unidad en Fe',
      description: 'Construir una comunidad cristiana unida en propósito y amor fraternal.'
    },
    {
      icon: BookOpen,
      title: 'Palabra de Dios',
      description: 'Fundamentar todo nuestro ministerio en la verdad bíblica y la sana doctrina.'
    },
    {
      icon: Hands,
      title: 'Servicio Cristiano',
      description: 'Servir con humildad y dedicación en la obra del Señor Jesucristo.'
    },
    {
      icon: Star,
      title: 'Excelencia',
      description: 'Ofrecer contenido de calidad que honre el nombre de nuestro Señor.'
    }
  ];

  const goals = [
    {
      number: '01',
      title: 'Evangelización Digital',
      description: 'Utilizar las plataformas digitales para alcanzar almas perdidas y compartir el mensaje de salvación.'
    },
    {
      number: '02',
      title: 'Edificación Espiritual',
      description: 'Fortalecer la fe de los creyentes a través de enseñanza bíblica sólida y contenido inspirador.'
    },
    {
      number: '03',
      title: 'Comunidad Internacional',
      description: 'Crear una red global de hermanos en Cristo que se apoyen mutuamente en la fe.'
    },
    {
      number: '04',
      title: 'Impacto Social',
      description: 'Generar un impacto positivo en la sociedad a través de valores cristianos y acciones de amor.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <div className="flex justify-center mb-6">
              <div className="bg-yellow-400 p-4 rounded-full shadow-lg">
                <Heart className="h-12 w-12 text-blue-900" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold">
              Nuestra Misión & Visión
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Descubre el propósito que Dios ha puesto en nuestro corazón para servir 
              a Su reino y impactar vidas alrededor del mundo.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-16 -mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mission Card */}
            <Card className="bg-white shadow-xl border-0 transform hover:scale-105 transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-3 text-2xl">
                  <Target className="h-8 w-8 text-yellow-400" />
                  <span>Nuestra Misión</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="text-lg text-gray-700 leading-relaxed space-y-4">
                  <p>
                    <strong className="text-blue-900">Compartir el mensaje de esperanza y fe en Jesucristo</strong> 
                    a través de la radio y televisión online, alcanzando a todas las naciones con 
                    el poder transformador del evangelio.
                  </p>
                  <p>
                    Nos dedicamos a proclamar la Palabra de Dios con fidelidad, ofrecer contenido 
                    que edifique la fe de los creyentes, y ser un faro de luz en un mundo que 
                    necesita conocer el amor de Cristo.
                  </p>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                  <p className="text-sm text-gray-700 italic">
                    "Por tanto, id, y haced discípulos a todas las naciones..." - Mateo 28:19
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Vision Card */}
            <Card className="bg-white shadow-xl border-0 transform hover:scale-105 transition-all duration-300">
              <CardHeader className="bg-gradient-to-r from-yellow-500 to-yellow-400 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-3 text-2xl">
                  <Eye className="h-8 w-8 text-blue-900" />
                  <span>Nuestra Visión</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="text-lg text-gray-700 leading-relaxed space-y-4">
                  <p>
                    <strong className="text-blue-900">Ser un medio cristiano de referencia internacional</strong>, 
                    impactando vidas con la palabra de Dios y la música inspiradora, siendo instrumentos 
                    en las manos del Señor para Su gloria.
                  </p>
                  <p>
                    Aspiramos a ser una plataforma que conecte corazones con Cristo, que forme 
                    discípulos comprometidos, y que sea reconocida por su excelencia en 
                    la comunicación del mensaje cristiano.
                  </p>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                  <p className="text-sm text-gray-700 italic">
                    "Vosotros sois la luz del mundo..." - Mateo 5:14
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Nuestros Valores Cristianos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Los principios bíblicos que guían cada aspecto de nuestro ministerio 
              y moldean nuestra identidad como familia de fe.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-4 rounded-full w-fit mx-auto group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-6 w-6 text-yellow-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Nuestros Objetivos Ministeriales
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Las metas específicas que perseguimos para cumplir con el llamado 
              que Dios ha puesto en nuestro ministerio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {goals.map((goal, index) => (
              <Card key={index} className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-yellow-400 font-bold text-2xl p-4 rounded-full min-w-[4rem] h-16 flex items-center justify-center">
                      {goal.number}
                    </div>
                    <div className="space-y-3 flex-1">
                      <h3 className="text-xl font-semibold text-gray-900">{goal.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{goal.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold">
              Únete a Nuestra Misión
            </h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              Forma parte de esta gran familia de fe que está impactando vidas 
              y llevando esperanza a través de los medios digitales.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/radio" 
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center space-x-2"
            >
              <Heart className="h-5 w-5" />
              <span>Escucha Nuestra Radio</span>
            </a>
            
            <a 
              href="/tv" 
              className="border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-blue-900 font-semibold px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center space-x-2"
            >
              <Globe className="h-5 w-5" />
              <span>Ve Nuestros Servicios</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Mission;