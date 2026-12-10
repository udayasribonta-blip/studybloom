const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, "");
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const sessionStorageKey = "studybloom-supabase-session";

export const supabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

const readSession = () => {
  try {
    return JSON.parse(localStorage.getItem(sessionStorageKey) || "null");
  } catch {
    return null;
  }
};

const saveSession = (session) => {
  const value = {
    access_token: session.access_token,
    refresh_token: session.refresh_token,
    expires_at: session.expires_at || Math.floor(Date.now() / 1000) + (session.expires_in || 3600),
  };
  localStorage.setItem(sessionStorageKey, JSON.stringify(value));
  return value;
};

async function authRequest(path, body) {
  const response = await fetch(`${supabaseUrl}/auth/v1/${path}`, {
    method: "POST",
    headers: { apikey: supabaseAnonKey, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.msg || result.message || result.error_description || "Supabase sign-in failed.");
  if (!result.access_token) throw new Error("Supabase did not return a login session. Check that anonymous sign-ins are enabled.");
  return saveSession(result);
}

export async function getSupabaseSession() {
  if (!supabaseConfigured) throw new Error("Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env first.");
  const current = readSession();
  if (current?.access_token && current.expires_at > Math.floor(Date.now() / 1000) + 60) return current;

  if (current?.refresh_token) {
    try {
      return await authRequest("token?grant_type=refresh_token", { refresh_token: current.refresh_token });
    } catch {
      localStorage.removeItem(sessionStorageKey);
    }
  }
  return authRequest("signup", { data: {} });
}

async function databaseRequest(path, { method = "GET", body } = {}) {
  const session = await getSupabaseSession();
  const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
      ...(method === "POST" ? { Prefer: "return=minimal" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.message || result.details || "Supabase could not save chat history.");
  }
  return method === "GET" ? response.json() : null;
}

export async function loadTutorMessages() {
  return databaseRequest("tutor_messages?select=id,role,content,created_at&order=created_at.asc&limit=200");
}

export async function saveTutorMessage(role, content) {
  return databaseRequest("tutor_messages", { method: "POST", body: [{ role, content }] });
}

export async function askTutor(payload) {
  if (import.meta.env.DEV) {
    const response = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "Tutor request failed.");
    return result;
  }

  const session = await getSupabaseSession();
  const response = await fetch(`${supabaseUrl}/functions/v1/tutor`, {
    method: "POST",
    headers: {
      apikey: supabaseAnonKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || result.message || "Tutor request failed.");
  return result;
}
