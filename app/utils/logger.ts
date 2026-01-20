// Minimal logger for server-side and critical logging
// Only logs errors and critical state changes

type LogLevel = 'error' | 'warn' | 'info';

interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
}

class Logger {
  private shouldLog(level: LogLevel): boolean {
    // In production, log only errors and warnings
    if (process.env.NODE_ENV === 'production') {
      return level === 'error' || level === 'warn';
    }
    // In development, log everything
    return true;
  }

  private formatMessage(entry: LogEntry): string {
    const timestamp = new Date(entry.timestamp).toISOString();
    return `[${timestamp}] [${entry.level.toUpperCase()}] ${entry.message}`;
  }

  error(message: string, context?: Record<string, unknown>): void {
    if (!this.shouldLog('error')) return;

    const entry: LogEntry = {
      level: 'error',
      message,
      timestamp: new Date().toISOString(),
      context,
    };

    // In production, send to monitoring service
    // For now, console.error in all environments
    console.error(this.formatMessage(entry), context || '');
  }

  warn(message: string, context?: Record<string, unknown>): void {
    if (!this.shouldLog('warn')) return;

    const entry: LogEntry = {
      level: 'warn',
      message,
      timestamp: new Date().toISOString(),
      context,
    };

    console.warn(this.formatMessage(entry), context || '');
  }

  // Only for critical state changes
  info(message: string, context?: Record<string, unknown>): void {
    if (!this.shouldLog('info')) return;

    const entry: LogEntry = {
      level: 'info',
      message,
      timestamp: new Date().toISOString(),
      context,
    };

    // Only log in development or if explicitly needed
    if (process.env.NODE_ENV !== 'production') {
      console.info(this.formatMessage(entry), context || '');
    }
  }
}

// Export singleton instance
export const logger = new Logger();
