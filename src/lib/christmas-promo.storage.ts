export function readSessionFlag(key: string): boolean {
  try {
    return sessionStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

export function writeSessionFlag(key: string): void {
  try {
    sessionStorage.setItem(key, "1");
  } catch {
    /* private mode */
  }
}

export function readPopupDismissedAt(key: string): number | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

export function writePopupDismissedAt(key: string): void {
  try {
    localStorage.setItem(key, String(Date.now()));
  } catch {
    /* private mode */
  }
}

export function isPopupInCooldown(dismissedAt: number | null, dismissDays: number): boolean {
  if (dismissedAt == null) return false;
  const ms = dismissDays * 24 * 60 * 60 * 1000;
  return Date.now() - dismissedAt < ms;
}
