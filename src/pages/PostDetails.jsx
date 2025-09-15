import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function PostDetails({ posts }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) return <div>Post not found</div>;

  return (
    <div style={{ textAlign: 'center', padding: '20px' }}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>
      <h1>{post.title}</h1>
      {post.mediaType === 'image' ? (
        <img src={post.media} alt={post.title} style={{ width: '50%', marginTop: '10px' }} />
      ) : (
        <video src={post.media} controls style={{ width: '50%', marginTop: '10px' }} />
      )}
      <p>{post.caption}</p>
    </div>
  );
}

export default PostDetails;
