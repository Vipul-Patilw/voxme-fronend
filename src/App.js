// src/App.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VoiceRecorder from './VoiceRecorder';
import VoiceList from './VoiceList';
function App() {
  const [posts, setPosts] = useState([]);
  const [audio, setAudio] = useState(null);
  const [caption, setCaption] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8000/api/posts/')
      .then(res => setPosts(res.data));
  }, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('audio', audio);
    formData.append('caption', caption);
    formData.append('user', 1); // TODO: Replace with real user

    await axios.post('http://localhost:8000/api/posts/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      }
    });
    window.location.reload();
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>🎙️ VoxMe - Voice Feed</h1>

      <form onSubmit={handleUpload}>
        <div>
        <VoiceRecorder />
        </div>
    
  
        <input type="text" value={caption} placeholder="Caption..." onChange={(e) => setCaption(e.target.value)} />
        <button type="submit">Upload</button>
      </form>

      <hr />
      <div>  <VoiceList /></div>
    
      {/* {posts.map(post => (
        <div key={post.id} style={{ marginBottom: '20px' }}>
          <strong>{post.username}</strong>
          <p>{post.caption}</p>
          <audio controls src={`http://localhost:8000${post.audio}`}></audio>
        </div>
      ))} */}
    </div>
  );
}

export default App;
