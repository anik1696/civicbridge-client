"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, FolderKanban, MapPin, Pencil, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import type { SocialEvent } from "@/types/event";
import { formatEventDate, toDateInputValue } from "@/lib/utils";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { SectionHeader } from "@/components/SectionHeader";
import { EventsGridSkeleton } from "@/components/Skeletons";
import { EventForm, type EventFormValues } from "@/components/EventForm";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { Button, buttonVariants } from "@/components/ui/Button";

function ManageEventsContent() {
  const [events, setEvents] = useState<SocialEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingEvent, setEditingEvent] = useState<SocialEvent | null>(null);
  const [deletingEvent, setDeletingEvent] = useState<SocialEvent | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function loadMyEvents() {
    setLoading(true);
    try {
      const data = await api.getMyEvents();
      setEvents(data);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to load your events."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMyEvents();
  }, []);

  async function handleUpdate(values: EventFormValues) {
    if (!editingEvent) return;
    try {
      const updated = await api.updateEvent(editingEvent._id, values);
      setEvents((prev) =>
        prev.map((item) => (item._id === editingEvent._id ? updated : item))
      );
      setEditingEvent(null);
      toast.success("Event updated successfully.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update event."
      );
    }
  }

  async function handleDeleteConfirm() {
    if (!deletingEvent) return;
    setDeleting(true);
    try {
      await api.deleteEvent(deletingEvent._id);
      setEvents((prev) => prev.filter((item) => item._id !== deletingEvent._id));
      setDeletingEvent(null);
      toast.success("Event deleted successfully.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to delete event."
      );
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeader
          title="Manage Your Events"
          description="Edit details or delete events that you posted."
          align="left"
          onCanvas
        />
        <Link
          href="/create-event"
          className={buttonVariants({ variant: "primary", size: "md" })}
        >
          Create New Event
        </Link>
      </div>

      <div className="mt-10">
        {loading ? (
          <EventsGridSkeleton count={3} />
        ) : events.length === 0 ? (
          <div className="surface-card rounded-3xl p-12 text-center">
            <FolderKanban className="mx-auto h-10 w-10 text-[#c2410c]" />
            <h3 className="mt-3 font-display text-lg font-semibold">
              You haven&apos;t created any events yet
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Start a community drive in your neighborhood and manage it here.
            </p>
            <Link
              href="/create-event"
              className={buttonVariants({
                variant: "primary",
                size: "md",
                className: "mt-5",
              })}
            >
              Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="surface-card flex h-full flex-col overflow-hidden rounded-2xl shadow-sm"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                  <img
                    src={event.thumbnailUrl}
                    alt={event.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#ea580c] shadow-sm">
                    {event.eventType}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-stone-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#ea580c]" />
                      <span>{formatEventDate(event.eventDate)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#ea580c]">
                      <Users className="h-3.5 w-3.5" />
                      {event.participantCount ?? 0}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display line-clamp-2 text-lg font-semibold text-stone-900">
                    {event.title}
                  </h3>

                  <p className="mt-2 flex items-center gap-1.5 text-sm text-stone-600">
                    <MapPin className="h-4 w-4 shrink-0 text-[#c2410c]" />
                    <span className="truncate">{event.location}</span>
                  </p>

                  <div className="mt-auto grid grid-cols-2 gap-3 pt-5">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setEditingEvent(event)}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Update</span>
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      onClick={() => setDeletingEvent(event)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Delete</span>
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Update Event Modal */}
      {editingEvent ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="surface-card my-8 w-full max-w-2xl rounded-3xl p-6 shadow-2xl sm:p-8">
            <h2 className="font-display text-xl font-bold text-stone-900">
              Update Event
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Modify your event details below. Event date must remain in the future.
            </p>
            <div className="mt-6">
              <EventForm
                initialValues={{
                  title: editingEvent.title,
                  description: editingEvent.description,
                  eventType: editingEvent.eventType,
                  thumbnailUrl: editingEvent.thumbnailUrl,
                  location: editingEvent.location,
                  eventDate: toDateInputValue(editingEvent.eventDate),
                }}
                submitLabel="Save Changes"
                submittingLabel="Saving..."
                onSubmit={handleUpdate}
                onCancel={() => setEditingEvent(null)}
              />
            </div>
          </div>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(deletingEvent)}
        title="Delete Event"
        description={`Are you sure you want to permanently delete "${deletingEvent?.title}"? All volunteer registrations for this event will also be removed.`}
        confirmLabel="Delete Event"
        loading={deleting}
        onCancel={() => setDeletingEvent(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}

export default function ManageEventsPage() {
  return (
    <ProtectedRoute>
      <ManageEventsContent />
    </ProtectedRoute>
  );
}
