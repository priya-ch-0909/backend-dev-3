const express = require('express');
const requestLogger = require('./middleware/requestLogger');

const app = express();
const PORT = process.env.PORT || 3000;

// Use the request logger middleware
app.use(requestLogger);

// Sample routes for testing
app.get('/', (req, res) => {
  res.json({ message: 'Request logging middleware is working!' });
});

app.get('/api/users', (req, res) => {
  res.json({ users: ['user1', 'user2', 'user3'] });
});

app.post('/api/login', (req, res) => {
  res.json({ success: true, token: 'fake-jwt-token' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Logs will be saved to ./logs/requests.log`);
});