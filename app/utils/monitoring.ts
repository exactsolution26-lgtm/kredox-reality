// Lightweight error and uptime monitoring
// No UI widgets - silent background monitoring

interface MonitoringEvent {
  type: 'error' | 'route_failure' | 'performance';
  message: string;
  context?: Record<string, unknown>;
  timestamp: string;
  route?: string;
}

class MonitoringService {
  private events: MonitoringEvent[] = [];
  private readonly MAX_EVENTS = 100; // Keep last 100 events in memory

  // Track server errors
  trackError(error: Error, context?: Record<string, unknown>, route?: string): void {
    const event: MonitoringEvent = {
      type: 'error',
      message: error.message,
      context: {
        ...context,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      },
      timestamp: new Date().toISOString(),
      route,
    };

    this.addEvent(event);
    
    // In production, send to monitoring service (Sentry, LogRocket, etc.)
    if (process.env.NODE_ENV === 'production') {
      // TODO: Integrate with production monitoring service
      // Example: Sentry.captureException(error, { contexts: { custom: context } });
    }
  }

  // Track route failures
  trackRouteFailure(route: string, statusCode: number, context?: Record<string, unknown>): void {
    const event: MonitoringEvent = {
      type: 'route_failure',
      message: `Route ${route} failed with status ${statusCode}`,
      context,
      timestamp: new Date().toISOString(),
      route,
    };

    this.addEvent(event);
  }

  // Track performance metrics
  trackPerformance(metric: string, value: number, route?: string): void {
    const event: MonitoringEvent = {
      type: 'performance',
      message: `${metric}: ${value}ms`,
      context: { value },
      timestamp: new Date().toISOString(),
      route,
    };

    this.addEvent(event);
  }

  private addEvent(event: MonitoringEvent): void {
    this.events.push(event);
    
    // Keep only last MAX_EVENTS
    if (this.events.length > this.MAX_EVENTS) {
      this.events.shift();
    }
  }

  // Get recent events (for debugging/admin)
  getRecentEvents(limit: number = 10): MonitoringEvent[] {
    return this.events.slice(-limit).reverse();
  }

  // Clear old events
  clearEvents(): void {
    this.events = [];
  }
}

// Export singleton instance
export const monitoring = new MonitoringService();
