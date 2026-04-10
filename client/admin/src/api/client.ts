const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, "") ??
  "";

interface RequestOptions {
  accessToken?: string;
}

interface WriteOptions extends RequestOptions {
  body?: unknown;
}

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = "Request failed";
    try {
      const data = (await response.json()) as { detail?: string };
      if (typeof data.detail === "string" && data.detail.length > 0) {
        message = data.detail;
      }
    } catch {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export async function apiGet<T>(
  path: string,
  options?: RequestOptions,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: options?.accessToken
      ? { Authorization: `Bearer ${options.accessToken}` }
      : undefined,
  });

  return readJson<T>(response);
}

async function writeJson<T>(
  method: "POST" | "PATCH",
  path: string,
  options?: WriteOptions,
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (options?.accessToken) {
    headers.Authorization = `Bearer ${options.accessToken}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: JSON.stringify(options?.body ?? {}),
  });

  return readJson<T>(response);
}

export function apiPost<T>(path: string, options?: WriteOptions): Promise<T> {
  return writeJson("POST", path, options);
}

export function apiPatch<T>(path: string, options?: WriteOptions): Promise<T> {
  return writeJson("PATCH", path, options);
}
