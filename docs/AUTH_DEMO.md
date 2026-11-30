# Demo authentication

Front end only. No server, API route, database, email or OAuth exists.

- `/register` creates a "demo account": name, email and a SHA-256 hash of the password are saved in this browser's `localStorage` (`clipforge:demo-users:v1`). Validation: name, email format, password of 8+ characters with a letter and a number, matching confirmation, accepted terms, a strength meter.
- `/login` checks the email and password against those saved accounts. "Keep me signed in" stores the session in `localStorage`, otherwise in `sessionStorage`. "Explore with the demo account" signs in a shared demo user. Wrong email or password show specific errors; loading and success states are shown.
- Google buttons are visible but not connected: clicking shows a notice. "Forgot?" explains that no email can be sent.
- `/app/**` is guarded in the browser (`StudioShell`): a signed-out visitor is sent to `/login?next=...`; after sign-in they return to the page they asked for (only `/app` paths are accepted). The navbar shows Log in and Sign up when signed out, and an avatar menu (Open studio, My clips, Calendar, Log out) when signed in. The Studio sidebar shows the user and a Log out link.

This is not security. Anyone can edit localStorage, and the hash is not a real credential store. Replace `src/lib/auth.ts` with a real provider before launch.
