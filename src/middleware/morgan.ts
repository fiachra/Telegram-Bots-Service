import morgan from 'morgan';

import { logger } from '../utils/logger';

const stream = {
  // Use the http severity
  write: (message: string) => logger.http(message),
};

const morganMiddleware = morgan(':remote-addr :method :url :status :res[content-length] - :response-time ms', {
  stream,
});

export default morganMiddleware;
