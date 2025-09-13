import React, { useState } from 'react';
import { BookOpen, Calendar, Clock, Search, ArrowRight, Tag } from 'lucide-react';

const NewsScreen = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const categories = [
    { id: 'todas', name: 'Todas', emoji: '📰' },
    { id: 'iglesia', name: 'Iglesia', emoji: '⛪' },
    { id: 'internacional', name: 'Mundial', emoji: '🌍' },
    { id: 'eventos', name: 'Eventos', emoji: '🎉' },
    { id: 'testimonios', name: 'Testimonios', emoji: '🙏' }
  ];

  const newsArticles = [
    {
      id: 1,
      title: 'Gran Conferencia de Avivamiento 2024',
      excerpt: 'Miles se congregan en búsqueda de renovación espiritual durante tres días de conferencias transformadoras.',
      content: 'Durante tres días intensos de oración, adoración y enseñanza, miles de cristianos se reunieron para buscar un nuevo avivamiento en sus vidas. Los testimonios de sanidad y restauración marcaron cada sesión, con predicadores internacionales compartiendo mensajes poderosos que tocaron corazones y transformaron vidas.',
      author: 'Pastor Miguel Rodríguez',
      date: '2024-01-15',
      readTime: '5 min',
      category: 'eventos',
      image: '🔥',
      featured: true
    },
    {
      id: 2,
      title: 'Movimiento Cristiano Juvenil Crece 40%',
      excerpt: 'Estudio revela crecimiento significativo de grupos cristianos en universidades latinoamericanas.',
      content: 'Los grupos de estudio bíblico y las organizaciones cristianas estudiantiles han experimentado un crecimiento sin precedentes, con jóvenes de 18 a 25 años buscando propósito y comunidad en sus años formativos. Este fenómeno se extiende por todo el continente.',
      author: 'Dra. Carmen Silva',
      date: '2024-01-12',
      readTime: '3 min',
      category: 'internacional',
      image: '👥'
    },
    {
      id: 3,
      title: '"Dios Restauró Mi Matrimonio"',
      excerpt: 'María y José comparten cómo la fe transformó su relación después de años de dificultades.',
      content: 'Después de 15 años de matrimonio y al borde del divorcio, esta pareja descubrió el poder restaurador de Dios en su relación. Su testimonio ha inspirado a cientos de parejas que enfrentan crisis similares.',
      author: 'Familia Martínez',
      date: '2024-01-10',
      readTime: '4 min',
      category: 'testimonios',
      image: '💕'
    },
    {
      id: 4,
      title: 'Nueva Serie: "Profundizando en las Escrituras"',
      excerpt: 'Serie especial de 12 semanas explorando los libros proféticos con herramientas modernas.',
      content: 'Esta serie combina exégesis bíblica tradicional con recursos digitales interactivos, permitiendo a los participantes una comprensión más profunda de la Palabra de Dios y su aplicación práctica.',
      author: 'Pastor David Hernández',
      date: '2024-01-08',
      readTime: '2 min',
      category: 'iglesia',
      image: '📖'
    },
    {
      id: 5,
      title: 'Iglesias se Unen por Ayuda Social',
      excerpt: 'Alianza de 50 iglesias lanza programa integral para comunidades vulnerables.',
      content: 'El programa "Manos de Cristo en Acción" ha logrado crear una red de apoyo que beneficia a más de 2,000 familias en situación de vulnerabilidad social, ofreciendo alimentación, educación y atención médica.',
      author: 'Alianza Cristiana Social',
      date: '2024-01-05',
      readTime: '6 min',
      category: 'iglesia',
      image: '🤝'
    }
  ];

  const filteredNews = newsArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todas' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric',
      month: 'short'
    });
  };

  if (selectedArticle) {
    return (
      <div className="screen news-screen article-view">
        <div className="article-header">
          <button 
            className="back-btn"
            onClick={() => setSelectedArticle(null)}
          >
            ← Volver
          </button>
          <div className="article-category">
            <span className="category-badge">
              {categories.find(cat => cat.id === selectedArticle.category)?.emoji} 
              {categories.find(cat => cat.id === selectedArticle.category)?.name}
            </span>
          </div>
        </div>

        <div className="article-content">
          <div className="article-image">
            <span className="article-emoji">{selectedArticle.image}</span>
          </div>
          
          <h1 className="article-title">{selectedArticle.title}</h1>
          
          <div className="article-meta">
            <div className="meta-item">
              <Calendar className="meta-icon" />
              <span>{formatDate(selectedArticle.date)}</span>
            </div>
            <div className="meta-item">
              <Clock className="meta-icon" />
              <span>{selectedArticle.readTime}</span>
            </div>
          </div>

          <div className="article-body">
            <p className="article-excerpt">{selectedArticle.excerpt}</p>
            <p>{selectedArticle.content}</p>
          </div>

          <div className="article-author">
            <strong>Por: {selectedArticle.author}</strong>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="screen news-screen">
      {/* Header */}
      <div className="screen-header">
        <h1>📰 Noticias Cristianas</h1>
        <p>Mantente informado sobre la obra de Dios</p>
      </div>

      {/* Search */}
      <div className="search-section">
        <div className="search-bar">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Buscar noticias..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="categories-section">
        <div className="categories-scroll">
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <span className="category-emoji">{category.emoji}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Featured Article */}
      {filteredNews.find(article => article.featured) && selectedCategory === 'todas' && !searchTerm && (
        <div className="featured-section">
          <div className="section-header">
            <span>⭐ Destacado</span>
          </div>
          {(() => {
            const featured = filteredNews.find(article => article.featured);
            return (
              <div 
                className="featured-card"
                onClick={() => setSelectedArticle(featured)}
              >
                <div className="featured-image">
                  <span className="featured-emoji">{featured.image}</span>
                </div>
                <div className="featured-content">
                  <h3>{featured.title}</h3>
                  <p>{featured.excerpt}</p>
                  <div className="featured-meta">
                    <span>{formatDate(featured.date)}</span>
                    <span>•</span>
                    <span>{featured.readTime}</span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* News List */}
      <div className="news-section">
        <div className="news-list">
          {filteredNews.filter(article => !article.featured || selectedCategory !== 'todas' || searchTerm).map((article) => (
            <div 
              key={article.id} 
              className="news-item"
              onClick={() => setSelectedArticle(article)}
            >
              <div className="news-image">
                <span className="news-emoji">{article.image}</span>
              </div>
              <div className="news-content">
                <div className="news-category">
                  {categories.find(cat => cat.id === article.category)?.name}
                </div>
                <h3 className="news-title">{article.title}</h3>
                <p className="news-excerpt">{article.excerpt}</p>
                <div className="news-meta">
                  <span>{article.author}</span>
                  <span>•</span>
                  <span>{formatDate(article.date)}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
              </div>
              <ArrowRight className="news-arrow" />
            </div>
          ))}
        </div>
      </div>

      {/* No Results */}
      {filteredNews.length === 0 && (
        <div className="no-results">
          <BookOpen className="no-results-icon" />
          <h3>No se encontraron noticias</h3>
          <p>Intenta con otros términos de búsqueda</p>
        </div>
      )}
    </div>
  );
};

export default NewsScreen;