import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import './config/database';
import { getApiBaseUrl } from './config/apiUrl';
import apiRouter from './routes/api';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 8000;
const apiBaseUrl = getApiBaseUrl(PORT);

app.use(cors());
app.use(express.json());
app.use('/api', apiRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', apiBaseUrl });
});

app.listen(PORT, () => {
  console.log(`Octofit Tracker backend listening at ${apiBaseUrl}`);
});

export default app;
