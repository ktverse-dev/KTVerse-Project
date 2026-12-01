// Internal Supabase Auth identity. Members only use their username; no email is collected or sent.
export function usernameToAuthEmail(username: string) {
  return `${username.trim().toLowerCase()}@accounts.ktverse.invalid`;
}
