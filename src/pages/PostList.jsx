import React from "react";
import { Link } from "react-router-dom";
import PostCard from "../components/PostCard";

function PostList({ posts }) {
  return (
    <div style={{ padding: "20px" }}>
      <h1>All Posts</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {posts.map((post) => (
          <div key={post.id} style={{ textAlign: "center" }}>
            <PostCard post={post} />
            
            <Link to={`/post/${post.id}`}>
              <button style={{ marginTop: "10px", padding: "5px 10px" }}>
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PostList;
