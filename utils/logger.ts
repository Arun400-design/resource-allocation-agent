type LogContext = Record<string, unknown>;

export class Logger {
  constructor(private readonly scope: string) {}

  /**
   * Writes an informational message with optional structured context.
   */
  info(message: string, context?: LogContext): void {
    this.write('INFO', message, context);
  }

  /**
   * Writes a warning message with optional structured context.
   */
  warn(message: string, context?: LogContext): void {
    this.write('WARN', message, context);
  }

  /**
   * Writes an error message with optional structured context.
   */
  error(message: string, context?: LogContext): void {
    this.write('ERROR', message, context);
  }

  private write(level: string, message: string, context?: LogContext): void {
    const payload = context ? ` ${JSON.stringify(context)}` : '';
    console.log(`[${level}] [${this.scope}] ${message}${payload}`);
  }
}
