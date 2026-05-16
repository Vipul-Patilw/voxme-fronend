import React, { useEffect, useState } from 'react';
import axios from 'axios';

const VoiceList = () => {
  const [voices, setVoices] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8000/api/voice-messages/')
      .then(res => setVoices(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h3>🎙️ All Voice Messages</h3>
      {voices.map(voice => (
          <div key={voice.id}  className="voice-card">
          <div className="voice-header">
            <div className="avatar">🎧</div>
            <div className="meta">
              <span className="username">@user{voice.id}</span>
              <span className="time">
            {new Date(voice.uploaded_at).toLocaleString()}
              </span>
            </div>
          </div>
          <audio controls>
  <source src={`${voice.audio_file}`} type="audio/webm" />
  Your browser does not support the audio element.
</audio>
        </div>



      ))}
    </div>
  );
};

export default VoiceList;
