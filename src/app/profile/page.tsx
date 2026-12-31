"use client";

import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { toast } from "sonner";
import { updateUser, useSession } from "@/lib/auth-client";
import { profileUpdateSchema } from "@/lib/validators";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/Button";

function ProfileContent() {
  const { data: session } = useSession();
  const user = session?.user;

  const [name, setName] = useState(user?.name || "");
  const [photoURL, setPhotoURL] = useState(user?.image || "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhotoURL(user.image || "");
    }
  }, [user]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});

    const parsed = profileUpdateSchema.safeParse({ name, photoURL });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      toast.error(parsed.error.issues[0]?.message || "Invalid profile details.");
      return;
    }

    setSaving(true);
    try {
      const res = await updateUser({
        name: parsed.data.name,
        image: parsed.data.photoURL,
      });

      if (res?.error) {
        toast.error(res.error.message || "Failed to update profile.");
        return;
      }

      toast.success("Your profile has been updated!");
    } catch {
      toast.error("Could not update profile right now.");
    } finally {
      setSaving(false);
    }
  }

  const avatarPreview =
    photoURL ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      name || "User"
    )}&background=0f766e&color=fff`;

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Account Settings"
        title="Your Profile"
        description="Review your account information and update your display name or profile picture."
        align="left"
      />

      <div className="surface-card mt-8 rounded-3xl p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-4 border-b border-stone-200 pb-6">
          <img
            src={avatarPreview}
            alt={name || "Profile preview"}
            className="h-16 w-16 rounded-full object-cover ring-2 ring-teal-600/30"
          />
          <div className="min-w-0">
            <p className="truncate font-display text-lg font-bold text-stone-900">
              {user?.name}
            </p>
            <p className="truncate text-sm text-stone-500">
              {user?.email}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-5" noValidate>
          <div>
            <label
              htmlFor="profile-name"
              className="mb-1.5 block text-sm font-medium text-stone-700"
            >
              Display Name
            </label>
            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-sm text-stone-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
            {errors.name ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="profile-photo"
              className="mb-1.5 block text-sm font-medium text-stone-700"
            >
              Profile Picture URL
            </label>
            <input
              id="profile-photo"
              type="url"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              className="h-11 w-full rounded-xl border border-stone-300 bg-white px-3.5 text-sm text-stone-900 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
            {errors.photoURL ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.photoURL}
              </p>
            ) : null}
          </div>

          <Button type="submit" variant="primary" size="lg" disabled={saving}>
            <Save className="h-4 w-4" />
            <span>{saving ? "Saving..." : "Update Profile"}</span>
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}
