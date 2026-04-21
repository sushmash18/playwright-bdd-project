import * as fs from 'fs';
import * as path from 'path';

export class Logger {
  private static logFilePath = path.join(process.cwd(), 'reports', 'test-execution.log');

  private static ensureLogFileExists(): void {
    const logDir = path.dirname(this.logFilePath);
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
  }

  private static formatMessage(level: string, message: string): string {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level}] ${message}`;
  }

  private static writeLog(level: string, message: string): void {
    this.ensureLogFileExists();
    const formattedMessage = this.formatMessage(level, message);

    // Console output with colors
    const colors: { [key: string]: string } = {
      INFO: '\x1b[36m',    // Cyan
      ERROR: '\x1b[31m',   // Red
      WARN: '\x1b[33m',    // Yellow
      DEBUG: '\x1b[35m',   // Magenta
      SUCCESS: '\x1b[32m', // Green
    };
    const reset = '\x1b[0m';
    console.log(`${colors[level] || ''}${formattedMessage}${reset}`);

    // File output
    fs.appendFileSync(this.logFilePath, formattedMessage + '\n');
  }

  static info(message: string): void {
    this.writeLog('INFO', message);
  }

  static error(message: string): void {
    this.writeLog('ERROR', message);
  }

  static warn(message: string): void {
    this.writeLog('WARN', message);
  }

  static debug(message: string): void {
    this.writeLog('DEBUG', message);
  }

  static success(message: string): void {
    this.writeLog('SUCCESS', message);
  }

  static clearLog(): void {
    if (fs.existsSync(this.logFilePath)) {
      fs.unlinkSync(this.logFilePath);
    }
  }
}