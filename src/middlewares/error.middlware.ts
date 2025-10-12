import { NextFunction, Request, Response } from "express";
import { CustomError } from "../common/entities/custom-error";

export const logsErrors = (
  error: any,
  _req: Request,
  _res: Response,
  next: NextFunction
) => {
  console.error("Error capturado:", error);
  next(error);
};

export const errorHandler = (
  error: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  res.status(500).json({ error: "Internal server error", stack: error.stack });
};

export const customHandlerError = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof CustomError) {
    return res.status(error.statusCode).json({
      status: error.statusCode,
      error: error.message,
    });
  } else {
    next(error);
  }
};
