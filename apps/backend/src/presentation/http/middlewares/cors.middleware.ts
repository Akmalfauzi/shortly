import cors from '@elysiajs/cors';

export const corsMiddleware = cors({
  origin: true, // Allow all origins for now, can be configured
  allowedHeaders: ['Content-Type', 'Authorization'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  credentials: true
});