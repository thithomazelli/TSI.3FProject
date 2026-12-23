import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoggingService {
  error(message: string, cause?: unknown): void {
    console.error(`[3F] ${message}`, cause);
  }
}
