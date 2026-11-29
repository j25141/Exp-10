const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;   // Heroku assigns the port through process.env.PORT

const messages = [];

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Dynamic data: generated on the server for every request
app.get('/api/info', (req, res) => {
  res.json({
    platform: process.env.DYNO ? 'Heroku' : 'Local machine',
    nodeVersion: process.version,
    serverTime: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
  });
});

app.get('/api/messages', (req, res) => res.json(messages));

app.post('/api/messages', (req, res) => {
  const text = (req.body.text || '').toString().trim().slice(0, 200);
  if (!text) return res.status(400).json({ error: 'Message text is required' });
  const msg = { id: messages.length + 1, text, at: new Date().toISOString() };
  messages.push(msg);
  res.status(201).json(msg);
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
