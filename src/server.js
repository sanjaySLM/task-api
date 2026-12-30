import express from 'express';
import tasksRouter from './routes/tasks.js';

const app = express();

// Azure tells us which port to use through process.env.PORT.
// On your own machine it is not set, so we fall back to 3000.
const PORT = process.env.PORT || 3000;

// Stop at startup if the key is missing, so the API is never left open.
const API_KEY = process.env.API_KEY;
if (!API_KEY) throw new Error('API_KEY is missing');

// Middleware: runs on every request, before the routes.
// This one reads a JSON body and puts it in req.body.
app.use(express.json());

// Our own middleware: log each request, then call next() to continue.
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.json({ message: 'Task API is running' });
});

// Blocks the request unless it has the correct x-api-key header.
const checkKey = (req, res, next) => {
  if (req.headers['x-api-key'] !== API_KEY) {
    return res.status(401).json({ error: 'Invalid API key' });
  }
  next();
};

// Every route in tasksRouter starts with /api/tasks
app.use('/api/tasks', checkKey, tasksRouter);

// No route matched
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler: Express recognises it by its 4 parameters.
app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    error: status >= 500 ? 'Something went wrong' : err.message,
  });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Server running on port ${PORT}`);
});
