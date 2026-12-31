export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Education",
  "Healthcare",
  "Food Drive",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

export interface SocialEvent {
  _id: string;
  title: string;
  description: string;
  eventType: EventType;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
  creatorEmail: string;
  creatorName: string;
  creatorImage?: string;
  createdAt: string;
  updatedAt: string;
  participantCount?: number;
  hasJoined?: boolean;
}

export interface JoinedEventRecord {
  _id: string;
  eventId: string;
  userEmail: string;
  userName: string;
  joinedAt: string;
  event: SocialEvent;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
