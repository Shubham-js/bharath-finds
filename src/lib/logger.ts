import "server-only";

type LogLevel = "info" | "warn" | "error";
type LogContext = Record<string, unknown>;

/**
 * Minimal structured logger for server code. One JSON line per event, so platform log
 * drains (Vercel, Datadog, CloudWatch) can index the fields. Never pass secrets in context.
 */
function write(level: LogLevel, event: string, context: LogContext = {}) {
  const line = JSON.stringify({ level, event, time: new Date().toISOString(), ...context });
  if (level === "error") console.error(line);
  else if (level === "warn") console.warn(line);
  else console.info(line);
}

export const logger = {
  info: (event: string, context?: LogContext) => write("info", event, context),
  warn: (event: string, context?: LogContext) => write("warn", event, context),
  error: (event: string, context?: LogContext) => write("error", event, context),
};
