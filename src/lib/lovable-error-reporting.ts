/**
 * Generic error reporting utility.
 * Replace this with your own error monitoring service (e.g. Sentry, Datadog).
 */
export function reportLovableError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  console.error("[Error]", error, context);
}
