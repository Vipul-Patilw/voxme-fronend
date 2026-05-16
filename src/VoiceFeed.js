import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './VoiceFeed.css';
import VoiceList from './VoiceList';
import VoiceRecorder from './VoiceRecorder';
const VoiceFeed = () => {
  const [voices, setVoices] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/voices/')
      .then(res => setVoices(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="feed-container">
      <h1 className="feed-title">🎙️ VoxMe Feed</h1>
     < VoiceList/>

      <VoiceRecorder />
    </div>
  );
};

export default VoiceFeed;
