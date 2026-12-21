// Front-end session flag only — this guards the routes so internal pages
// cannot be opened by typing the URL directly, but it is NOT real
// security: anyone can set it in their own browser.
// TODO: replace with the backend session once the API is ready — sign-in
// returns a token + role, the role decides student vs instructor area,
// and the API itself rejects requests without a valid token.
const KEY = 'commit-y-session-role'

export function startSession(role) {
  try {
    sessionStorage.setItem(KEY, role)
  } catch {
    // Storage unavailable (private mode): navigation still works for
    // this visit, the guard will simply ask to sign in again.
  }
}

export function endSession() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    // Nothing to clear.
  }
}

export function sessionRole() {
  try {
    return sessionStorage.getItem(KEY)
  } catch {
    return null
  }
}
