const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.post('/payload', (req, res) => {
  console.log('Received payload:', req.body);
  res.json({ status: 'success', received: req.body });
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
