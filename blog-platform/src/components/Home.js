import React from 'react';
import { Link } from 'react-router-dom';

const Home = ({ posts }) => {
  return (
    <div className="blog-container">
      <h1 className="blog-heading">🚀 Dev Blogs</h1>
      <div className="blog-grid">
        {posts.map((post) => (
          <div className="blog-card" key={post.id}>
            <h3 className="blog-title">{post.title}</h3>
            <p className="blog-summary">{post.summary}</p>
            {post.external ? (
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="blog-btn outline">
                🌐 Read on External Site
              </a>
            ) : (
              <Link to={`/post/${post.id}`} className="blog-btn">
                📖 Read More
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
