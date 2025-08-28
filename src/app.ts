// src/index.js
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import express, { Express } from 'express';
import helmet from 'helmet';

import { errorHandler } from './middleware/error-handling';
import morganMiddleware from './middleware/morgan';
import routes from './routes';

dotenv.config();

const corsOptions = {
  origin: function (origin: string | undefined, callback: Function) {
    if (origin) {
      // Echo back the origin sent by the client
      callback(null, origin);
    } else {
      // Handle the case where the origin is not provided (like server-to-server requests)
      callback(null, true);
    }
  },
  credentials: true, // Enable credentials
  optionsSuccessStatus: 200,
};

const app: Express = express();

app.use(cors(corsOptions));
app.use(morganMiddleware);
app.use(helmet());
app.use(cookieParser());

app.use(express.json());
app.use('/', routes);
app.use(errorHandler);

export default app;
