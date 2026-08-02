// --- Auth UI components (use in your pages) ---
export { MagicLinkForm } from "./components/MagicLinkForm";

// --- Logout Button ---
export { LogoutButton } from "./components/logout-button";

// --- Auth hook (use for custom UI or accessing session) ---
// NOTE: USE THIS HOOK ONLY IN CLIENT COMPONENTS ("use client")
export { useAuth } from "./auth.hooks";

// --- Server-side session utilities (use in your server components & actions) ---
// NOTE: USE THESE FUNCTIONS ONLY IN SERVER COMPONENTS / SERVER ACTIONS
export { requireSession, getOptionalSession } from "./auth.actions";

// --- Validation schemas (shared between client and server) ---
export { MagicLinkSchema } from "./auth.schemas";

// --- Types ---
export type {
  Session,
  User,
  ServerSession,
  MagicLinkCredentials,
  MagicLinkFieldErrors,
} from "./auth.types";

// --- Schemas ---
export type { MagicLinkInput } from "./auth.schemas";
