import React from 'react';
import PostCard from '../components/PostCard';
import { useNavigate } from 'react-router-dom';

function ViewPosts({ posts }) {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>All Posts</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {posts.length === 0 ? (
          <p>No posts yet. Create one!</p>
        ) : (
          posts.map((p) => <PostCard key={p.id} post={p} />)
        )}
      </div>
      <button onClick={() => navigate('/create')}>Create Another Post</button>
    </div>
  );
}

export default ViewPosts;
