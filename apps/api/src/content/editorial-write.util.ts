/**
 * Editorial PATCH routes (admin) — enabled outside production or when explicitly flagged.
 */
export function isEditorialWriteEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  if (env.NODE_ENV !== 'production') {
    return true;
  }
  return env.ADMIN_WRITE_ENABLED === 'true';
}