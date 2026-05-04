// --- Auth UI components (use in your pages) ---
export { LoginForm } from "./components/login-form";
export { SignupForm } from "./components/signup-form";

// --- Logout Button ---
export { LogoutButton } from "./components/logout-button";

// --- Auth hook (use for custom UI or accessing session) ---
// NOTE: USE THIS HOOK ONLY IN CLIENT COMPONENTS ("use client")
export { useAuth } from "./auth.hooks";

// --- Server-side session utilities (use in your server components & actions) ---
// NOTE: USE THESE FUNCTIONS ONLY IN SERVER COMPONENTS / SERVER ACTIONS
export { requireSession, getOptionalSession } from "./auth.actions";

// --- Server-side auth actions (used internally by useAuth hook) ---
export { signInAction, signUpAction } from "./auth.actions";

// --- Validation schemas (shared between client and server) ---
export { SignInSchema, SignUpSchema } from "./auth.schemas";

// --- Types ---
export type {
  Session,
  User,
  ServerSession,
  SignInCredentials,
  SignUpCredentials,
  SignInFieldErrors,
  SignUpFieldErrors,
  AuthState,
} from "./auth.types";

// --- Schemas ---
export type { SignInInput, SignUpInput } from "./auth.schemas";
