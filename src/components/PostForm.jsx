import React, { useState } from 'react';

function PostForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [media, setMedia] = useState(null); 
  const [mediaType, setMediaType] = useState(null); 

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setMedia(url);

    if (file.type.startsWith('image')) {
      setMediaType('image');
    } else if (file.type.startsWith('video')) {
      setMediaType('video');
    } else {
      alert('Please upload only image or video');
      setMedia(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, caption, media, mediaType });
  
    setTitle('');
    setCaption('');
    setMedia(null);
    setMediaType(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '300px',
        margin: 'auto',
        gap: '10px',
        padding: '20px',
        border: '1px solid #20bdedff',
        borderRadius: '8px',
        background: '#99e8f5ff'
      }}
    >
      <input
        type="file"
        accept="image/*,video/*"
        onChange={handleFileChange}
        required
      />
      {media && (
        <div style={{ textAlign: 'center' }}>
          {mediaType === 'image' ? (
            <img src={media} alt="preview" style={{ width: '100%' }} />
          ) : (
            <video src={media} controls style={{ width: '100%' }} />
          )}
        </div>
      )}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        required
      />
      <button type="submit">Post</button>
    </form>
  );
}

export default PostForm;
