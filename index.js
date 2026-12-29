const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Neo Backend is running!');
});

app.post('/api/agnes', async (req, res) => {
  res.json({ message: 'Agnes AI integrated' });
});

app.post('/api/kling', async (req, res) => {
  res.json({ message: 'Kling AI integrated' });
});

app.listen(port, () => {

  console.log(`Server running on port ${port}`);
});
