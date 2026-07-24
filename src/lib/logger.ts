type LogLevel = "debug" | "info" | "warn" | "error";

class Logger {
  private level: LogLevel = "info";

  setLevel(level: LogLevel) {
    this.level = level;
  }

  private shouldLog(level: LogLevel): boolean {
    const levels: Record<LogLevel, number> = {
      debug: 0,
      info: 1,
      warn: 2,
      error: 3,
    };
    return levels[level] >= levels[this.level];
  }

  debug(...args: unknown[]) {
    if (this.shouldLog("debug")) console.debug("[DEBUG]", ...args);
  }

  info(...args: unknown[]) {
    if (this.shouldLog("info")) console.info("[INFO]", ...args);
  }

  warn(...args: unknown[]) {
    if (this.shouldLog("warn")) console.warn("[WARN]", ...args);
  }

  error(...args: unknown[]) {
    if (this.shouldLog("error")) console.error("[ERROR]", ...args);
  }
}

export const logger = new Logger();
