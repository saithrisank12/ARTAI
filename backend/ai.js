const axios = require('axios');
// Function to generate writing prompts using Hugging Face API
async function generateWritingPrompt() {
  try {
    const response = await axios.post('https://api-inference.huggingface.co/models/gpt2', {
      inputs: 'Generate a creative writing prompt about',
    }, {
      headers: { 'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}` },
    });
    return response.data;
  } catch (error) {
    console.error('Error generating writing prompt:', error);
    return null;
  }
}

module.exports = { generateWritingPrompt };
