import React, { useState } from 'react';
import { Routes, Route } from "react-router-dom";
import PostDetails from "./pages/PostDetails";
import Landing from './pages/Landing';
import CreatePost from './pages/CreatePost';
import ViewPosts from './pages/ViewPosts';

function App() {
  const [posts, setPosts] = useState([]); 

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/create" element={<CreatePost posts={posts} setPosts={setPosts} />} />
      <Route path="/view" element={<ViewPosts posts={posts} />} />
     
      <Route path="/post/:id" element={<PostDetails posts={posts} />} />
    </Routes>
  );
}

export default App;
