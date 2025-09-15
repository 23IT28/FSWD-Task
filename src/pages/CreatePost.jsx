import React from 'react';
import { useNavigate } from 'react-router-dom';
import PostForm from '../components/PostForm';

function CreatePost({ posts, setPosts }) {
  const navigate = useNavigate();

  const handleNewPost = (post) => {
    const newPost = { ...post, id: Date.now() };
    setPosts([...posts, newPost]);
    alert('Post Created!');
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Create a New Post</h2>
      <PostForm onSubmit={handleNewPost} />
      <button onClick={() => navigate('/view')} style={{ marginTop: '20px' }}>
        View All Posts
      </button>
    </div>
  );
}

export default CreatePost;
