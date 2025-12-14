import express, { Express } from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';
import logger from './logger';
import routes from './routes';

const app: Express = express();

const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
};

app.use(pinoHttp({ logger }));
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

app.get('/', (_req, res) => {
  res.json({
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

export default app;
