import React from 'react';

const NewsSection = ({ news }) => {
  return (
    <section className="news-section" id="news">
      <h2 className="section-header">Latest News</h2>
      <div className="news-grid">
        {news.map((article) => (
          <article key={article.id} className="news-card">
            <img src={article.imageUrl} alt={article.title} className="news-image" />
            <div className="news-content">
              <div className="news-meta">
                <span>{article.category}</span>
                <span>{new Date(article.date).toLocaleDateString()}</span>
              </div>
              <h3 className="news-title">{article.title}</h3>
              <p className="news-summary">{article.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default NewsSection;
