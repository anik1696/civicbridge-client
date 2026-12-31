"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { SectionHeader } from "@/components/SectionHeader";
import { EventForm, type EventFormValues } from "@/components/EventForm";

function CreateEventContent() {
  const router = useRouter();

  async function handleCreate(values: EventFormValues) {
    try {
      await api.createEvent(values);
      toast.success("Event created successfully!");
      router.push("/upcoming-events");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to create event."
      );
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Organizer Studio"
        title="Create a Social Service Event"
        description="Schedule a neighborhood cleanup, tree plantation, or aid distribution. Only future dates are accepted."
        align="left"
      />

      <div className="surface-card mt-8 rounded-3xl p-6 shadow-sm sm:p-8">
        <EventForm
          submitLabel="Publish Event"
          submittingLabel="Publishing Event..."
          onSubmit={handleCreate}
        />
      </div>
    </div>
  );
}

export default function CreateEventPage() {
  return (
    <ProtectedRoute>
      <CreateEventContent />
    </ProtectedRoute>
  );
}
