const axios = require('axios');
const sharp = require('sharp');

// Function to generate an image using an AI model
async function generateImage(prompt) {
  const maxRetries = 3;
  let retryCount = 0;

  while (retryCount < maxRetries) {
    try {
      const response = await axios.post('https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-3.5-large', {
        inputs: prompt,
      }, {
        headers: { 'Authorization': `Bearer ${process.env.HUGGINGFACE_API_KEY}` },
        responseType: 'arraybuffer'
      });

      // Process the image with sharp
      const processedImage = await sharp(response.data)
        .jpeg() // Convert to JPEG format
        .toBuffer();

      return processedImage;
    } catch (error) {
      retryCount++;
      if (retryCount < maxRetries) {
        console.log(`Retrying... Attempt ${retryCount + 1}`);
        await new Promise(resolve => setTimeout(resolve, 2000)); // Wait 2 seconds before retrying
      } else {
        console.error('Error generating image:', error);
        return null;
      }
    }
  }
}

module.exports = { generateImage };