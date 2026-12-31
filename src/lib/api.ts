import type { ApiResponse, JoinedEventRecord, SocialEvent } from "@/types/event";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

async function fetchJwtToken(): Promise<string | null> {
  try {
    const res = await fetch("/api/auth/jwt", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });
    if (!res.ok) return null;
    const payload = (await res.json()) as { success: boolean; token?: string };
    return payload.token || null;
  } catch {
    return null;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  authMode: "none" | "optional" | "required" = "none"
): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type") && options.body) {
    headers.set("Content-Type", "application/json");
  }

  if (authMode !== "none") {
    const token = await fetchJwtToken();
    if (!token && authMode === "required") {
      throw new Error("Please sign in to perform this action.");
    }
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    cache: "no-store",
  });

  const json = (await response.json().catch(() => ({}))) as ApiResponse<T> & {
    message?: string;
  };

  if (!response.ok || json.success === false) {
    throw new Error(json.message || `Request failed with status ${response.status}`);
  }

  return json.data;
}

export const api = {
  getRecentEvents: () => request<SocialEvent[]>("/api/events/recent"),

  getUpcomingEvents: (params?: { search?: string; type?: string; sort?: string }) => {
    const query = new URLSearchParams();
    if (params?.search) query.set("search", params.search);
    if (params?.type && params.type !== "All") query.set("type", params.type);
    if (params?.sort) query.set("sort", params.sort);
    const qs = query.toString();
    return request<SocialEvent[]>(`/api/events${qs ? `?${qs}` : ""}`);
  },

  getEventById: (id: string) =>
    request<SocialEvent>(`/api/events/${id}`, {}, "optional"),

  createEvent: (payload: {
    title: string;
    description: string;
    eventType: string;
    thumbnailUrl: string;
    location: string;
    eventDate: string;
  }) =>
    request<SocialEvent>(
      "/api/events",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      "required"
    ),

  getMyEvents: () =>
    request<SocialEvent[]>("/api/events/manage/my-events", {}, "required"),

  updateEvent: (
    id: string,
    payload: Partial<{
      title: string;
      description: string;
      eventType: string;
      thumbnailUrl: string;
      location: string;
      eventDate: string;
    }>
  ) =>
    request<SocialEvent>(
      `/api/events/${id}`,
      {
        method: "PATCH",
        body: JSON.stringify(payload),
      },
      "required"
    ),

  deleteEvent: (id: string) =>
    request<null>(
      `/api/events/${id}`,
      {
        method: "DELETE",
      },
      "required"
    ),

  joinEvent: (eventId: string) =>
    request<{ _id: string }>(
      "/api/joined-events",
      {
        method: "POST",
        body: JSON.stringify({ eventId }),
      },
      "required"
    ),

  getJoinedEvents: () =>
    request<JoinedEventRecord[]>("/api/joined-events", {}, "required"),

  leaveEvent: (eventId: string) =>
    request<null>(
      `/api/joined-events/${eventId}`,
      {
        method: "DELETE",
      },
      "required"
    ),
};
