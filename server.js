
const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const { sessions, conversations } = require('./mockData');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/sessions', (req, res) => {
  res.json(sessions);
});

app.get('/api/new-chat', (req, res) => {
  const id = `session-${nanoid(8)}`;
  const title = `New Chat ${new Date().toLocaleString()}`;
  sessions.unshift({ id, title });
  conversations[id] = [{ role: 'system', text: 'New session created.' }];
  res.json({ id, title });
});

app.get('/api/session/:id', (req, res) => {
  const id = req.params.id;
  const conv = conversations[id];
  if (!conv) return res.status(404).json({ error: 'Session not found' });
  res.json({ id, title: sessions.find(s => s.id===id)?.title || id, conversation: conv });
});

app.post('/api/chat/:id', (req, res) => {
  const id = req.params.id;
  const { question } = req.body;
  if (!conversations[id]) return res.status(404).json({ error: 'Session not found' });

  conversations[id].push({ role: 'user', text: question });

  const reply = {
    role: 'assistant',
    text: `Mock answer to: "${question}"`,
    table: {
      columns: ['Field', 'Value'],
      rows: [
        ['Question length', question.length],
        ['Session ID', id],
        ['Timestamp', new Date().toISOString()]
      ]
    }
  };

  conversations[id].push(reply);
  res.json(reply);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Mock API on port ${PORT}`));
