import React from 'react';
import { useParams, Link } from 'react-router-dom';

const Post = ({ posts }) => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) return <p className="not-found">Post not found</p>;

  return (
    <div className="post-container">
      <div className="post-hero">
        <h1 className="post-title">{post.title}</h1>
        <p className="post-summary">{post.summary}</p>
      </div>

      <div className="post-content">
        {post.content
          ? post.content.split('\n\n').map((para, i) => (
              <p key={i} className="post-paragraph">{para}</p>
            ))
          : <p>This is an external article. Check the homepage to read it.</p>}
      </div>

      <Link to="/" className="back-link">← Back to Home</Link>
    </div>
  );
};

export default Post;
