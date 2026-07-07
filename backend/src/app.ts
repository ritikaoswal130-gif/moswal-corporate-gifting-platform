import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';

import { env } from "./config/env";


const app = express();

app.use(cors({
  origin: env.CORS_ORIGIN || '*'
}));
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);

// Healthcheck
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

export default app;
