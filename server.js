const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');
const connectDatabase = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const agentRoutes = require('./routes/agentRoutes');
const dataRoutes = require('./routes/dataRoutes');
const reportRoutes = require('./routes/reportRoutes');
const { authenticateToken } = require('./middleware/authMiddleware');
const { errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

connectDatabase();

app.use(helmet());
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '10mb' }));
app.use(morgan('dev'));

app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'AI Rural Healthcare Guardian' });
});

app.use('/api/auth', authRoutes);
app.use('/api/agent', authenticateToken, agentRoutes);
app.use('/api/data', authenticateToken, dataRoutes);
app.use('/api/report', authenticateToken, reportRoutes);

app.get('/', (req, res) => {
  const clientDistPath = path.join(__dirname, 'client', 'dist', 'index.html');
  if (fs.existsSync(clientDistPath)) {
    return res.sendFile(clientDistPath);
  }

  res.type('html').send(`<!DOCTYPE html>
    <html lang="en">
      <head><meta charset="utf-8" /><title>AI Rural Healthcare Guardian</title></head>
      <body>
        <h1>AI Rural Healthcare Guardian</h1>
        <p>The frontend is available at <a href="http://localhost:3000">http://localhost:3000</a>.</p>
      </body>
    </html>`);
});

const clientDistPath = path.join(__dirname, 'client', 'dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.use(errorHandler);

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
