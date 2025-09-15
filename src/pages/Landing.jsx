import React from 'react';
import { useNavigate } from 'react-router-dom';

function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Welcome to MicroBlog</h1>
      <button onClick={() => navigate('/create')}>Create a Post</button>
      <button onClick={() => navigate('/view')} style={{ marginLeft: '20px' }}>
        View All Posts
      </button>
    </div>
  );
}

export default Landing;
