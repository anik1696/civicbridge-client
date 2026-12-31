"use client";

import { useState } from "react";
import { Calendar, Image as ImageIcon, MapPin } from "lucide-react";
import { toast } from "sonner";
import { EVENT_TYPES, type EventType } from "@/types/event";
import { eventFormSchema } from "@/lib/validators";
import { getTomorrowDateInputMin } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export interface EventFormValues {
  title: string;
  description: string;
  eventType: EventType;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
}

interface EventFormProps {
  initialValues?: Partial<EventFormValues>;
  submitLabel: string;
  submittingLabel: string;
  onSubmit: (values: EventFormValues) => Promise<void>;
  onCancel?: () => void;
}

export function EventForm({
  initialValues,
  submitLabel,
  submittingLabel,
  onSubmit,
  onCancel,
}: EventFormProps) {
  const [title, setTitle] = useState(initialValues?.title || "");
  const [description, setDescription] = useState(initialValues?.description || "");
  const [eventType, setEventType] = useState<EventType>(
    initialValues?.eventType || "Cleanup"
  );
  const [thumbnailUrl, setThumbnailUrl] = useState(
    initialValues?.thumbnailUrl || ""
  );
  const [location, setLocation] = useState(initialValues?.location || "");
  const [eventDate, setEventDate] = useState(initialValues?.eventDate || "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const minDate = getTomorrowDateInputMin();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});

    const parsed = eventFormSchema.safeParse({
      title,
      description,
      eventType,
      thumbnailUrl,
      location,
      eventDate,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      toast.error(parsed.error.issues[0]?.message || "Please fix the form errors.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(parsed.data);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label
          htmlFor="event-title"
          className="mb-1.5 block text-sm font-medium text-stone-700"
        >
          Event Title
        </label>
        <input
          id="event-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Winter Clothes Distribution – Mirpur 10, Dhaka"
          className="h-11 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-sm text-stone-900 focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
        {errors.title ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.title}
          </p>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="event-type"
            className="mb-1.5 block text-sm font-medium text-stone-700"
          >
            Event Type
          </label>
          <select
            id="event-type"
            value={eventType}
            onChange={(e) => setEventType(e.target.value as EventType)}
            className="h-11 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-sm text-stone-900 focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.eventType ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.eventType}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="event-date"
            className="mb-1.5 block text-sm font-medium text-stone-700"
          >
            Event Date (Future only)
          </label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              id="event-date"
              type="date"
              min={minDate}
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="h-11 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3.5 text-sm text-stone-900 focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>
          {errors.eventDate ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.eventDate}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="event-location"
          className="mb-1.5 block text-sm font-medium text-stone-700"
        >
          Location
        </label>
        <div className="relative">
          <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            id="event-location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Mohammadpur Town Hall, Dhaka"
            className="h-11 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3.5 text-sm text-stone-900 focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>
        {errors.location ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.location}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="event-thumbnail"
          className="mb-1.5 block text-sm font-medium text-stone-700"
        >
          Thumbnail Image URL
        </label>
        <div className="relative">
          <ImageIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            id="event-thumbnail"
            type="url"
            value={thumbnailUrl}
            onChange={(e) => setThumbnailUrl(e.target.value)}
            placeholder="https://images.unsplash.com/photo-..."
            className="h-11 w-full rounded-xl border border-stone-300 bg-white pl-10 pr-3.5 text-sm text-stone-900 focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>
        {errors.thumbnailUrl ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.thumbnailUrl}
          </p>
        ) : null}
        {thumbnailUrl.startsWith("http") ? (
          <div className="mt-3 overflow-hidden rounded-xl border border-stone-200">
            <img
              src={thumbnailUrl}
              alt="Event thumbnail preview"
              className="aspect-[16/9] max-h-48 w-full object-cover"
            />
          </div>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="event-description"
          className="mb-1.5 block text-sm font-medium text-stone-700"
        >
          Description
        </label>
        <textarea
          id="event-description"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the community goal, meeting point, items volunteers should bring, and expected impact..."
          className="w-full rounded-xl border border-stone-300 bg-white p-3.5 text-sm text-stone-900 focus:border-[#ea580c] focus:outline-none focus:ring-2 focus:ring-orange-500/20"
        />
        {errors.description ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.description}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        {onCancel ? (
          <Button type="button" variant="outline" onClick={onCancel} disabled={submitting}>
            Cancel
          </Button>
        ) : null}
        <Button type="submit" variant="primary" size="lg" disabled={submitting}>
          {submitting ? submittingLabel : submitLabel}
        </Button>
      </div>
    </form>
  );
}
