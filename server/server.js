
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'https://5fc01aae-dde5-4dde-bfd3-43097163cf9e.lovableproject.com'],
  credentials: true
}));
app.use(express.json());

// Initialize OpenAI with API key from environment variable
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Chat completion endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    console.log('Received chat request with messages:', messages.length);

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: { message: 'Missing or invalid messages array' } });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: messages.map(msg => ({
        role: msg.role,
        content: msg.content
      })),
      temperature: 0.7,
    });

    console.log('OpenAI API response received');
    
    const assistantMessage = {
      role: 'assistant',
      content: response.choices[0].message.content
    };

    return res.json({ message: assistantMessage });
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return res.status(500).json({ 
      error: { 
        message: error.message || 'An error occurred while processing your request' 
      } 
    });
  }
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
