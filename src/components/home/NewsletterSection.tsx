"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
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
    toast.success("Subscribed! We will send you upcoming event updates.");
    setEmail("");
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-slate-800 bg-[#0b1120] px-6 py-12 text-white shadow-lg sm:px-12 sm:py-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-400">
              Event updates
            </p>
            <h2 className="font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
              Get weekly updates on upcoming drives
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              Leave your email to hear about weekend cleanups, blanket drives,
              and volunteer openings around Dhaka.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="lg:col-span-6">
            <div className="flex flex-col gap-3 rounded-xl border border-slate-700 bg-slate-900/90 p-2 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address for newsletter"
                className="h-11 flex-1 rounded-lg bg-transparent px-4 text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <Button type="submit" variant="primary" size="md">
                <span>Subscribe</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2.5 pl-1 text-xs text-slate-400">
              Only event announcements. No spam.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
