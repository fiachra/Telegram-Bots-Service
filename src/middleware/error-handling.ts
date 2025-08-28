import { isCelebrateError } from 'celebrate';
import { NextFunction, Request, Response } from 'express';

import HttpError from '../utils/http-error';
import { logger } from '../utils/logger';

export type CelebrateErrorDetails = {
  segment: string;
  path: string | number;
  message: string;
};

export type ReturnError = {
  error: string;
  details: Error | CelebrateErrorDetails[];
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  let status = 500;
  let details;
  let message = err.message || 'Internal Server Error';
  let code = 0;
  const errCode = 'snapshot.error.unspecified';
  // eslint-disable-next-line prefer-destructuring
  const name = err.name;

  if (err instanceof HttpError) {
    // eslint-disable-next-line prefer-destructuring
    status = err.status;
  }

  if (isCelebrateError(err)) {
    // eslint-disable-next-line prefer-destructuring
    message = err.message;
    details = Array.from(err.details, ([name, value]) => {
      return {
        segment: name,
        path: value.details[0].path[0],
        message: value.details[0].message,
      };
    });
    status = 400;
  }

  // if (isPrismaError(err)) {
  //   status = 400;
  //   // eslint-disable-next-line prefer-destructuring
  //   message = err.message;
  //   if ((err as Prisma.PrismaClientKnownRequestError).code === 'P2025') {
  //     status = 404;
  //     code = 404;
  //   }
  // }

  if (status >= 500) {
    logger.error(err);
  }

  res.status(status).json({ object: 'error', name, error: message, code, errCode, details, message });
}
