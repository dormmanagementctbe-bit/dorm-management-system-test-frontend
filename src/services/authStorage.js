const STORAGE_KEY = "user";

/**
 * @typedef {"student" | "admin" | "superadmin"} Role
 * @typedef {{ id: string, role: Role, token: string }} StoredUser
 */

/**
 * @returns {StoredUser | null}
 */
export function getStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.id || !parsed?.role || !parsed?.token) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * @param {StoredUser} user
 */
export function setStoredUser(user) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearStoredUser() {
  localStorage.removeItem(STORAGE_KEY);
}

