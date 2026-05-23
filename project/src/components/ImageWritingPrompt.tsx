import React, { useState } from 'react';
import axios, { AxiosResponse } from 'axios';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
const ImageWritingPrompt = () => {
  const [prompt, setPrompt] = useState('');
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [userContent, setUserContent] = useState('');
  const [feedback, setFeedback] = useState('');

  const handleGenerateImage = async () => {
    try {
      const response = await axios.post('http://localhost:3005/api/generate-image', { prompt }, { responseType: 'blob' });
      const imageUrl = URL.createObjectURL(response.data);
      setImageSrc(imageUrl);
    } catch (error) {
      console.error('Error generating image:', error);
    }
  };

  const handleSubmitContent = async () => {
    // Placeholder for submitting user content and getting feedback
    // This can be expanded with AI analysis for feedback
    setFeedback('Your content is imaginative and well-structured!');
  };

  return (
    <div className="image-writing-prompt">
      <h2 className="text-3xl font-bold mb-4">Image Writing Prompt</h2>
      <div className="mb-4">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter a prompt for the image"
          className="input input-bordered w-full"
        />
        <button onClick={handleGenerateImage} className="btn btn-primary mt-2">
          Generate Image
        </button>
      </div>
      {imageSrc && (
        <div className="mb-4">
          <img src={imageSrc} alt="Generated" className="w-full h-auto" />
        </div>
      )}
      <div className="mb-4">
        <textarea
          value={userContent}
          onChange={(e) => setUserContent(e.target.value)}
          placeholder="Write your story or description here..."
          className="textarea textarea-bordered w-full h-40"
        />
        <button onClick={handleSubmitContent} className="btn btn-secondary mt-2">
          Submit Content
        </button>
      </div>
      {feedback && <div className="alert alert-info mt-4">{feedback}</div>}
    </div>
  );
};

export default ImageWritingPrompt;
