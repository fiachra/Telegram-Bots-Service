// src/index.js
import dotenv from 'dotenv'
import app from './app';

import { logger } from './utils/logger';

dotenv.config();

const port = process.env.PORT || 3000;

const server = app.listen(port, () => {
  logger.info(`[server]: Server is running at http://localhost:${port}`);
});

process.on('SIGTERM', async () => {
  logger.info('SIGTERM: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
  });
});

process
  .on('unhandledRejection', (error) => {
    logger.error(`unhandledRejection`, error);
  })
  .on('uncaughtException', (error) => {
    logger.error(`uncaughtException`, error);
  });

export default app;
