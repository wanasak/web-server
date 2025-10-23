const express = require('express');
const proxy = require('express-http-proxy');
const helmet = require('helmet');

const app = express();
app.use(helmet());
const port = 7000;

// ✅ Correct: pass the URL string directly
app.use('/api', proxy('http://localhost:3000'));
app.use('/', proxy('http://localhost:5173'));

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
});
