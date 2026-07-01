const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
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

app.use(errorHandler);

app.listen(PORT, HOST, () => {
  console.log(`Server running on http://${HOST}:${PORT}`);
});
