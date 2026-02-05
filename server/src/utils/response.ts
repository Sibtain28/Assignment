import { Response } from 'express';

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
  statusCode: number;
}

export const sendResponse = <T,>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T,
  error?: string
): Response => {
  return res.status(statusCode).json({
    success: statusCode >= 200 && statusCode < 300,
    message,
    data,
    error,
    statusCode,
  });
};

export const sendSuccess = <T,>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T
): Response => {
  return sendResponse(res, statusCode, message, data);
};

export const sendError = (
  res: Response,
  statusCode: number,
  message: string,
  error?: string
): Response => {
  return sendResponse(res, statusCode, message, undefined, error);
};
