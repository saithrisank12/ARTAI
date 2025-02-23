const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();
const { generateWritingPrompt } = require('./ai');
const { generateImage } = require('./imageGenerator');
const Performance = require('./models/Performance');
const User = require('./models/User');
const Article = require('./models/Article');
const Photo = require('./models/Photo');
const Post = require('./models/Post');

const app = express();
const PORT = 3005;

// Middleware
app.use(cors({
  origin:'http://localhost:5174',
  credentials: true,
}));
app.use(bodyParser.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));

// Serve frontend static files
const frontendPath = path.join(__dirname, 'frontend', 'dist'); // Change 'dist' to 'build' if using React
app.use(express.static(frontendPath));

// API Routes
app.get('/api/generate-prompt', async (req, res) => {
  const prompt = await generateWritingPrompt();
  res.json(prompt ? { prompt } : { error: 'Failed to generate writing prompt' });
});

app.post('/api/generate-image', async (req, res) => {
  const { prompt } = req.body;
  const image = await generateImage(prompt);
  if (image) {
    res.set('Content-Type', 'image/jpeg');
    res.send(image);
  } else {
    res.status(500).json({ error: 'Failed to generate image' });
  }
});

app.post('/api/performance', async (req, res) => {
  try {
    const { userId, analysis, feedback, suggestions } = req.body;
    const performance = new Performance({ userId, analysis, feedback, suggestions });
    await performance.save();
    res.status(201).json({ message: 'Performance data saved successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Error saving performance data' });
  }
});

app.get('/api/performance/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const performanceData = await Performance.find({ userId });
    res.json(performanceData);
  } catch (error) {
    res.status(500).json({ error: 'Error retrieving performance data' });
  }
});

app.post('/api/signup', async (req, res) => {
  const { name, email, interests } = req.body;
  try {
    const user = new User({ name, email, interests });
    await user.save();
    res.status(201).json({ message: 'User registered successfully', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/signin', async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    res.status(user ? 200 : 200).json({ message: user ? 'User signed in successfully' : 'User not found', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/post-article', async (req, res) => {
  const { userId, title, content } = req.body;
  try {
    const article = new Article({ userId, title, content });
    await article.save();
    res.status(201).json({ message: 'Article posted successfully', article });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/post-photo', async (req, res) => {
  const { userId, imageUrl, caption } = req.body;
  try {
    const photo = new Photo({ userId, imageUrl, caption });
    await photo.save();
    res.status(201).json({ message: 'Photo posted successfully', photo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/like-post', async (req, res) => {
  const { postId, userId } = req.body;
  try {
    const post = await Post.findById(postId);
    if (!post.likes.includes(userId)) {
      post.likes.push(userId);
      await post.save();
      res.status(200).json({ message: 'Post liked successfully', post });
    } else {
      res.status(400).json({ message: 'User already liked this post' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/comment-post', async (req, res) => {
  const { postId, userId, comment } = req.body;
  try {
    const post = await Post.findById(postId);
    post.comments.push({ userId, comment });
    await post.save();
    res.status(200).json({ message: 'Comment added successfully', post });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new route to fetch example articles
app.get('/api/example-articles', async (req, res) => {
  try {
    // Check if the database has any articles
    const articles = await Article.find({});
    if (articles.length === 0) {
      // Create a sample article if the database is empty
      const sampleArticle = new Article({
        userId: 'exampleUser',
        title: 'Welcome to the Community!',
        content: 'This is a sample article to get you started. Feel free to explore and share your thoughts with the community.'
      });
      await sampleArticle.save();
      articles.push(sampleArticle);
    }
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching example articles' });
  }
});

// Catch-all route to serve frontend for unknown routes
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}); 