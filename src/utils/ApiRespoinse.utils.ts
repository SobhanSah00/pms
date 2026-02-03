import type { Response } from 'express';

export interface IApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code?: string;
  };
  timestamp: string;
}

export class ApiResponse<T = any> {
  public success: boolean;
  public data: T | null;
  public message: string;
  public statusCode: number;
  public timestamp: string;

  constructor(
    statusCode: number,
    data: T | null,
    message: string = 'Success'
  ) {
    this.statusCode = statusCode;
    this.data = data;
    this.message = message;
    this.success = statusCode < 400;
    this.timestamp = new Date().toISOString();
  }

  // send(res: Response) {
  //   const response: IApiResponse<T> = {
  //     success: this.success,
  //     data: this.data,
  //     timestamp: this.timestamp,
  //   };

  //   if (!this.success) {
  //     response.error = {
  //       message: this.message,
  //     };
  //   }

  //   return res.status(this.statusCode).json(response);
  // }
}
