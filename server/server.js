require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDB = require('./config/db');
const { apiLimiter } = require('./middleware/rateLimiter');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const locationRoutes = require('./routes/locationRoutes');
const jobRoutes = require('./routes/jobRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const employerRoutes = require('./routes/employerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const savedJobRoutes = require('./routes/savedJobRoutes');
const publicRoutes = require('./routes/publicRoutes');

const app = express();

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

const defaultOrigins = [
  'http://localhost:5173',
];

const allowedOrigins = [...(process.env.CLIENT_URL || '').split(','), ...defaultOrigins]
  .map((origin) => origin.trim())
  .filter(Boolean)
  .filter((origin, index, list) => list.indexOf(origin) === index);

const vercelPreviewOrigin = /^https:\/\/jobseeker-[a-z0-9-]+\.vercel\.app$/i;
// Vite automatically picks the next free port (5174, 5175, ...) when 5173 is
// taken, so accept any localhost port while running in development.
const devLocalhostOrigin = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/i;

app.use(
  cors({
    origin(origin, callback) {
      const isDevLocalhost = process.env.NODE_ENV !== 'production' && devLocalhostOrigin.test(origin);
      if (!origin || allowedOrigins.includes(origin) || vercelPreviewOrigin.test(origin) || isDevLocalhost) {
        return callback(null, true);
      }
      const error = new Error(`Origin ${origin} is not allowed by CORS.`);
      error.statusCode = 403;
      return callback(error);
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// Public assets: company logos and official notification PDFs only.
// Resumes are NEVER served statically; they are streamed through protected API routes.
app.use('/uploads/logos', express.static(path.join(__dirname, 'uploads', 'logos'), { maxAge: '7d' }));
app.use('/uploads/profiles', express.static(path.join(__dirname, 'uploads', 'profiles'), { maxAge: '7d' }));
app.use('/uploads/notifications', express.static(path.join(__dirname, 'uploads', 'notifications'), { maxAge: '1d' }));

app.use('/api', apiLimiter);

app.get('/', (req, res) => {
  res.json({ success: true, service: 'JobSeeker API', health: '/api/health' });
});

app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'ok', service: 'JobSeeker API', time: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/employer', employerRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/saved-jobs', savedJobRoutes);
app.use('/api', publicRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    // eslint-disable-next-line no-console
    console.error('FATAL: JWT_SECRET must be set and at least 32 characters long.');
    process.exit(1);
  }

  await connectDB();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`JobSeeker API running on http://localhost:${PORT}`);
    // eslint-disable-next-line no-console
    console.log(`Allowed client origin(s): ${allowedOrigins.join(', ')}`);
  });
}

if (require.main === module) {
  start().catch((err) => {
    // eslint-disable-next-line no-console
    console.error('Failed to start JobSeeker API:', err.message);
    process.exit(1);
  });
}

module.exports = { app, start };
