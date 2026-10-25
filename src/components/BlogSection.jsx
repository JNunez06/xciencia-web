import React from 'react';

export default function BlogSection() {
  const blogPosts = [
    {
      id: 1,
      image: '/images/blog_1.jpg',
      title: 'Un Poco de Amor, Un Poco de Magia',
      snippet: 'Las historias sobre brujas y misterio hacen que cada lectura sea inolvidable. Aquí tienes 10 libros ideales.',
      link: '#blog-post-1'
    },
    {
      id: 2,
      image: '/images/blog_2.jpg',
      title: '100 Años de Winnie-the-Pooh',
      snippet: 'Celebra los clásicos entrañables con nuevas ediciones, perfectas para compartir con una nueva generación de lectores.',
      link: '#blog-post-2'
    },
    {
      id: 3,
      image: '/images/blog_3.jpg',
      title: 'Tu Guía para Narnia',
      snippet: '¿Acabas de cruzar el armario? Sigue nuestra guía completa para descubrir hacia dónde viajar después.',
      link: '#blog-post-3'
    }
  ];

  return (
    <section id="blog" className="blog-section">
      <div className="container">
        {/* Section Heading */}
        <h2 className="blog-section-title">
          Del Blog <span className="next-chapter-accent">Next Chapter</span>
        </h2>

        {/* 3 Column Grid */}
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <a href={post.link} className="blog-card-image-link" tabIndex={-1}>
                <div className="blog-image-wrapper">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="blog-img"
                    loading="lazy"
                  />
                </div>
              </a>
              <div className="blog-card-content">
                <h3 className="blog-post-title">
                  <a href={post.link}>{post.title}</a>
                </h3>
                <p className="blog-post-snippet">{post.snippet}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
