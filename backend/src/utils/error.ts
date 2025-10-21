import { Request, Response, NextFunction } from "express";

export class CustomError extends Error {
  constructor(message: string, public statusCode: number = 400) {
    super(message);
    this.statusCode = statusCode;
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  err: Error | CustomError | { error: any; message: string },
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = err instanceof CustomError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";
  const error = "error" in err ? err.error : undefined;

  res.status(statusCode).json({ errorMessage: message, error });
};
