export function isSameUser(leftUsername?: string | null, rightUsername?: string | null) {
  if (!leftUsername || !rightUsername) {
    return false;
  }

  return leftUsername.trim().toLowerCase() === rightUsername.trim().toLowerCase();
}
