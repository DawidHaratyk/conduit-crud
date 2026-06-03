import { Session } from "../types/user";

const SESSION_KEY = "conduit.session";

export function loadSession(): Session | null {
  try {
    const rawSession = window.localStorage.getItem(SESSION_KEY);

    if (!rawSession) {
      return null;
    }

    const session = JSON.parse(rawSession) as Partial<Session>;

    if (!session.token || !session.user) {
      return null;
    }

    return session as Session;
  } catch {
    return null;
  }
}

export function saveSession(session: Session): void {
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  window.localStorage.removeItem(SESSION_KEY);
}
