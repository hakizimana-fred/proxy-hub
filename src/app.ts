import express from 'express';
import healthRoutes from './routes/health.routes.js';

const app = express();

app.use(express.json());

app.use('/health', healthRoutes);

// Global error fallback
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({
    error: 'Internal server error'
  });
});

export default app;