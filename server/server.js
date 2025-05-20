
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'https://5fc01aae-dde5-4dde-bfd3-43097163cf9e.lovableproject.com'],
  credentials: true
}));
app.use(express.json());

// API health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Chat completion endpoint using HuggingFace Inference API (free tier)
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    console.log('Received chat request with messages:', messages.length);

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: { message: 'Missing or invalid messages array' } });
    }

    // Convert OpenAI format messages to a single text prompt for HuggingFace
    const prompt = messages.map(msg => {
      const role = msg.role === 'user' ? 'Human: ' : msg.role === 'assistant' ? 'AI: ' : 'System: ';
      return `${role}${msg.content}`;
    }).join('\n') + '\nAI: ';

    try {
      // Use HuggingFace Inference API (free tier)
      const response = await fetch('https://api-inference.huggingface.co/models/google/flan-t5-xxl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 250,
            temperature: 0.7,
            return_full_text: false
          }
        })
      });

      if (!response.ok) {
        let errorText = await response.text();
        console.error('HuggingFace API Error:', errorText);
        return res.status(response.status).json({ 
          error: { message: `Error from AI service: ${response.statusText}` }
        });
      }

      const data = await response.json();
      console.log('AI response received:', data);

      // HuggingFace returns generated text directly, not in OpenAI's format
      const assistantMessage = {
        role: 'assistant',
        content: Array.isArray(data) ? data[0].generated_text : data.generated_text || "I'm sorry, I couldn't generate a response."
      };

      return res.json({ message: assistantMessage });
    } catch (apiError) {
      console.error('AI API Error:', apiError);
      return res.status(500).json({ 
        error: { 
          message: apiError.message || 'Error communicating with AI API' 
        } 
      });
    }
  } catch (error) {
    console.error('Server Error:', error);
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
