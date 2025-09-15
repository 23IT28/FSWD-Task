import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

function PostCard({ post }) {
  const navigate = useNavigate();

  return (
    <div className="post-card">
      {post.mediaType === 'image' ? (
        <img src={post.media} alt={post.title} />
      ) : (
        <video src={post.media} controls />
      )}
      <h3>{post.title}</h3>
      <p>{post.caption}</p>
      <button onClick={() => navigate(`/post/${post.id}`)} style={{ marginTop: '10px' }}>
        View Details
      </button>
    </div>
  );
}

export default PostCard;
