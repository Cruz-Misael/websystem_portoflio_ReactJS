// Autenticação simples por senha única para o /admin.
// Sem server-only e sem módulos Node: precisa rodar também no middleware (edge).

export const SESSION_COOKIE = "portfolio_admin";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 dias

const IS_PROD = process.env.NODE_ENV === "production";

// Em produção não há padrão: sem segredo configurado, ninguém entra
// (o segredo fixo de desenvolvimento está no código público do repositório).
function getSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
  if (secret) return secret;
  return IS_PROD ? null : "dev-insecure-secret-change-me";
}

/** Senha do painel. Em desenvolvimento, sem a variável, vale "admin". */
export function getAdminPassword(): string | null {
  return process.env.ADMIN_PASSWORD || (IS_PROD ? null : "admin");
}

async function hmac(message: string): Promise<string> {
  const secret = getSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET/ADMIN_PASSWORD ausente");
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Gera um token de sessão assinado com expiração. */
export async function createSession(): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = String(exp);
  const sig = await hmac(payload);
  return `${payload}.${sig}`;
}

/** Valida um token de sessão (assinatura + expiração). */
export async function verifySession(
  token: string | undefined | null,
): Promise<boolean> {
  if (!token || !getSecret()) return false;
  const dot = token.indexOf(".");
  if (dot < 0) return false;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const exp = Number(payload);
  if (!Number.isFinite(exp) || exp * 1000 < Date.now()) return false;
  const expected = await hmac(payload);
  return timingSafeEqual(sig, expected);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const SESSION_MAX_AGE = SESSION_TTL_SECONDS;
