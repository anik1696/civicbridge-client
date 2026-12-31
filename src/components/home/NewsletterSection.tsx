"use client";

import { useState } from "react";
import { MailCheck } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";

export function NewsletterSection() {
  const [email, setEmail] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    toast.success("Thank you for joining the CivicBridge community digest.");
    setEmail("");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-teal-800 px-6 py-12 text-white shadow-lg sm:px-12 sm:py-16">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />

        <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-200">
              <MailCheck className="h-3.5 w-3.5" />
              Weekly Impact Dispatch
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Never miss a neighborhood drive near you
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-teal-100 sm:text-base">
              Receive curated Friday updates on weekend cleanups, winter clothing
              distributions, tree plantations, and volunteer openings across your city.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-5"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="h-12 flex-1 rounded-xl border border-white/25 bg-white/10 px-4 text-sm text-white placeholder:text-teal-100/70 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
            />
            <Button type="submit" variant="secondary" size="lg">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
