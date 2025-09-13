import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, User, ArrowRight, Search, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const News = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');

  const categories = [
    { id: 'todas', name: 'Todas las Noticias' },
    { id: 'iglesia', name: 'Vida de la Iglesia' },
    { id: 'internacional', name: 'Cristianismo Internacional' },
    { id: 'eventos', name: 'Eventos y Conferencias' },
    { id: 'testimonios', name: 'Testimonios' },
    { id: 'enseñanza', name: 'Enseñanza Bíblica' }
  ];

  const newsArticles = [
    {
      id: 1,
      title: 'Gran Conferencia de Avivamiento 2024: Miles se Congregan en Búsqueda de Renovación Espiritual',
      excerpt: 'La conferencia anual de avivamiento convocó a creyentes de toda Latinoamérica en una experiencia de fe transformadora que duró tres días consecutivos.',
      content: 'Durante tres días intensos de oración, adoración y enseñanza, miles de cristianos se reunieron para buscar un nuevo avivamiento en sus vidas. Los testimonios de sanidad y restauración marcaron cada sesión.',
      author: 'Pastor Miguel Rodríguez',
      date: '2024-01-15',
      readTime: '5 min',
      category: 'eventos',
      image: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&h=400&fit=crop',
      featured: true
    },
    {
      id: 2,
      title: 'Movimiento Cristiano Juvenil Crece un 40% en Universidades de América Latina',
      excerpt: 'Un estudio reciente revela el crecimiento significativo de grupos cristianos en campus universitarios, especialmente entre jóvenes de 18 a 25 años.',
      content: 'Los grupos de estudio bíblico y las organizaciones cristianas estudiantiles han experimentado un crecimiento sin precedentes, con jóvenes buscando propósito y comunidad en sus años formativos.',
      author: 'Dra. Carmen Silva',
      date: '2024-01-12',
      readTime: '3 min',
      category: 'internacional',
      image: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?w=800&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Testimonio: "Dios Restauró Mi Matrimonio Cuando Todo Parecía Perdido"',
      excerpt: 'María y José comparten cómo la fe y la oración transformaron su relación después de años de dificultades y separación.',
      content: 'Después de 15 años de matrimonio y al borde del divorcio, esta pareja descubrió el poder restaurador de Dios en su relación. Su testimonio ha inspirado a cientos de parejas.',
      author: 'Familia Martínez',
      date: '2024-01-10',
      readTime: '4 min',
      category: 'testimonios',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=800&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Nueva Serie de Estudios Bíblicos: "Profundizando en las Escrituras"',
      excerpt: 'Iniciamos una serie especial de 12 semanas explorando los libros proféticos del Antiguo Testamento con herramientas de estudio modernas.',
      content: 'Esta serie combina exégesis bíblica tradicional con recursos digitales interactivos, permitiendo a los participantes una comprensión más profunda de la Palabra de Dios.',
      author: 'Pastor David Hernández',
      date: '2024-01-08',
      readTime: '2 min',
      category: 'enseñanza',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop'
    },
    {
      id: 5,
      title: 'Iglesias se Unen para Programa de Ayuda Social en Comunidades Vulnerables',
      excerpt: 'Una alianza de 50 iglesias lanza programa integral de asistencia que incluye alimentación, educación y atención médica gratuita.',
      content: 'El programa "Manos de Cristo en Acción" ha logrado crear una red de apoyo que beneficia a más de 2,000 familias en situación de vulnerabilidad social.',
      author: 'Alianza Cristiana Social',
      date: '2024-01-05',
      readTime: '6 min',
      category: 'iglesia',
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&h=400&fit=crop'
    },
    {
      id: 6,
      title: 'Congreso Internacional de Misioneros Planifica Estrategias para 2024',
      excerpt: 'Representantes de 40 países se reúnen para coordinar esfuerzos evangelísticos y establecer nuevas rutas misioneras.',
      content: 'El evento congregó a líderes misioneros experimentados y nuevos llamados al campo misionero, estableciendo metas ambiciosas para el próximo quinquenio.',
      author: 'Comité Misionero Internacional',
      date: '2024-01-03',
      readTime: '4 min',
      category: 'internacional',
      image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&h=400&fit=crop'
    }
  ];

  const filteredNews = newsArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todas' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticle = newsArticles.find(article => article.featured);
  const regularArticles = filteredNews.filter(article => !article.featured);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      eventos: 'bg-blue-100 text-blue-800',
      internacional: 'bg-green-100 text-green-800',
      testimonios: 'bg-purple-100 text-purple-800',
      enseñanza: 'bg-yellow-100 text-yellow-800',
      iglesia: 'bg-red-100 text-red-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-4 rounded-full shadow-lg">
              <BookOpen className="h-12 w-12 text-yellow-400" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Noticias Cristianas
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mantente informado sobre lo que Dios está haciendo en Su iglesia 
            alrededor del mundo y en nuestra comunidad local.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar noticias..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`${selectedCategory === category.id 
                  ? 'bg-blue-900 hover:bg-blue-800' 
                  : 'hover:bg-blue-50 hover:text-blue-900'
                }`}
              >
                <Tag className="h-3 w-3 mr-1" />
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Article */}
        {featuredArticle && selectedCategory === 'todas' && !searchTerm && (
          <Card className="mb-12 bg-white shadow-xl border-0 overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src={featuredArticle.image} 
                  alt={featuredArticle.title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8 space-y-4">
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(featuredArticle.category)}`}>
                    Destacado
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(featuredArticle.category)}`}>
                    {categories.find(cat => cat.id === featuredArticle.category)?.name}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{featuredArticle.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(featuredArticle.date)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{featuredArticle.readTime}</span>
                    </div>
                  </div>
                  <Button className="bg-blue-900 hover:bg-blue-800">
                    Leer más
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularArticles.map((article) => (
            <Card key={article.id} className="bg-white shadow-lg border-0 hover:shadow-xl transition-all duration-300 group overflow-hidden">
              <div className="relative">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(article.category)}`}>
                    {categories.find(cat => cat.id === article.category)?.name}
                  </span>
                </div>
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-blue-900 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between pt-2">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <User className="h-3 w-3" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{formatDate(article.date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" className="text-blue-900 hover:bg-blue-50 p-2">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No se encontraron noticias</h3>
            <p className="text-gray-600">
              Intenta ajustar tu búsqueda o seleccionar una categoría diferente.
            </p>
          </div>
        )}

        {/* Load More */}
        {filteredNews.length > 0 && (
          <div className="text-center mt-12">
            <Button 
              size="lg" 
              variant="outline"
              className="border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-3"
            >
              Cargar más noticias
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default News;