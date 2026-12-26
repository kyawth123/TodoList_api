import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';
import type { Response } from 'express';

export interface ApiResponse<T> {
  success: true;
  status: number;
  message: string;
  data: T;
}

@Injectable()
export class ResponseInterceptorInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(
    context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponse<T>> {
    const response = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      map((data) => ({
        success: true,
        status: response.statusCode,
        message: '',
        data,
      })),
    );
  }
}
