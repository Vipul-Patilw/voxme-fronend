import React, { useState, useRef,useEffect } from 'react';
import axios from 'axios';
const VoiceRecorder = () => {
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const [showPopup, setShowPopup] = useState(false);
const [recordedBlob, setRecordedBlob] = useState(null);
const handlePost = async () => {
    if (!recordedBlob) return;
  
    const formData = new FormData();
    formData.append('voice_file', recordedBlob, 'voice_message.webm');
  
    try {
      await axios.post('http://localhost:8000/api/voice/', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setShowPopup(false);
      setRecordedBlob(null);
      window.location.reload();


    } catch (error) {
      console.error('Upload error:', error);
    }
  };
  
  const startRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);
    mediaRecorderRef.current = mediaRecorder;
    audioChunksRef.current = [];

    mediaRecorder.ondataavailable = (event) => {
      audioChunksRef.current.push(event.data);
    };

    mediaRecorder.onstop = async () => {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
      const formData = new FormData();
      formData.append('audio', audioBlob, 'voice_message.webm');

      try {
        const res = await axios.post('http://localhost:8000/api/upload-voice/', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        });
        console.log('Uploaded!', res.data);
      } catch (err) {
        console.error('Upload failed', err);
      }
    };

    mediaRecorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
  };
  useEffect(() => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          const blob = new Blob([event.data], { type: 'audio/webm' });
          setRecordedBlob(blob);
          setShowPopup(true);
        }
      };
    }
  }, []);
  return (
   
<div className="record-container">
  <button
    onMouseDown={startRecording}
    onMouseUp={stopRecording}
    onTouchStart={startRecording}
    onTouchEnd={stopRecording}
    className={`record-button ${recording ? 'recording' : ''}`}
  >
    <span className="mic-icon">🎤</span>
    <span className="button-text">
      {recording ? 'Recording...' : 'Hold to Record'}
    </span>
    {recording && <span className="pulse-ring" />}
  </button>
  {showPopup && (
  <div className="popup-overlay">
    <div className="popup">
      <p>Do you want to post this voice message?</p>
      <div className="popup-actions">
        <button onClick={handlePost}>Post</button>
        <button onClick={() => setShowPopup(false)}>Discard</button>
      </div>
    </div>
  </div>
)}

</div>


   
  );
  
};

export default VoiceRecorder;

