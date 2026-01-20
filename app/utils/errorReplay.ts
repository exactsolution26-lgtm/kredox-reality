// Error replay support - Store last failed action payload and allow manual retry

interface FailedAction {
  id: string;
  action: string;
  payload: Record<string, unknown>;
  error: string;
  timestamp: string;
  route?: string;
  retryCount: number;
}

class ErrorReplayService {
  private failedActions: FailedAction[] = [];
  private readonly MAX_STORED = 50; // Keep last 50 failed actions

  /**
   * Store a failed action for potential replay
   */
  storeFailedAction(
    action: string,
    payload: Record<string, unknown>,
    error: Error | string,
    route?: string
  ): string {
    const failedAction: FailedAction = {
      id: `failed-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      action,
      payload,
      error: error instanceof Error ? error.message : error,
      timestamp: new Date().toISOString(),
      route,
      retryCount: 0,
    };

    this.failedActions.push(failedAction);

    // Keep only last MAX_STORED actions
    if (this.failedActions.length > this.MAX_STORED) {
      this.failedActions.shift();
    }

    // In production, also log to monitoring service
    if (process.env.NODE_ENV === 'production') {
      // TODO: Send to monitoring service
    }

    return failedAction.id;
  }

  /**
   * Get all failed actions
   */
  getFailedActions(): FailedAction[] {
    return [...this.failedActions]; // Return copy
  }

  /**
   * Get a specific failed action by ID
   */
  getFailedAction(id: string): FailedAction | undefined {
    return this.failedActions.find((action) => action.id === id);
  }

  /**
   * Mark action as retried (increment retry count)
   */
  markAsRetried(id: string): boolean {
    const action = this.failedActions.find((a) => a.id === id);
    if (action) {
      action.retryCount += 1;
      return true;
    }
    return false;
  }

  /**
   * Remove a failed action (after successful retry or manual removal)
   */
  removeFailedAction(id: string): boolean {
    const index = this.failedActions.findIndex((a) => a.id === id);
    if (index !== -1) {
      this.failedActions.splice(index, 1);
      return true;
    }
    return false;
  }

  /**
   * Clear all failed actions
   */
  clearAll(): void {
    this.failedActions = [];
  }
}

// Export singleton instance
export const errorReplay = new ErrorReplayService();

// Export type for use in components
export type { FailedAction };
