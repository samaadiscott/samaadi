"use client";

import { FormEvent, useState } from "react";
import SiteNav from "@/components/SiteNav";

type SubmissionStatus = "idle" | "sending" | "success" | "error";

export default function FeedbackPage() {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("https://formspree.io/f/mzegdpgb", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        const detail = Array.isArray(result?.errors)
          ? result.errors.map((item: { message?: string }) => item.message).filter(Boolean).join(" ")
          : "";
        throw new Error(detail || "Your feedback couldn't be sent. Please try again.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error && error.name === "TimeoutError"
          ? "The form is taking too long to respond. Please try again."
          : error instanceof Error
            ? error.message
            : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <>
      <SiteNav activePage="feedback" />
      <main className="min-h-screen bg-[#F5F1EA] px-[6vw] py-[clamp(4rem,9vw,8rem)] text-[#171717]">
        <div className="mx-auto max-w-[900px]">
          <p className="mb-5 font-sans text-xs font-bold uppercase tracking-[0.16em] text-[#A9161E]">Your turn</p>
          <h1 className="font-display text-[clamp(4rem,10vw,8.5rem)] leading-[0.82]">SAY SOMETHING.</h1>
          <p className="mt-8 max-w-2xl font-sans text-lg leading-[1.8] text-black/65">
            Challenge an argument, suggest an improvement, point out something I've missed, or tell me what you'd like to see on the site. <strong>Thoughtful disagreement is welcome.</strong>
          </p>

          <form onSubmit={handleSubmit} className="mt-12 space-y-7 border-t border-black/15 pt-8">
            <input type="hidden" name="_subject" value="New feedback from Samaadi.net" />
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block font-sans text-sm font-bold">
                What is this about?
                <select name="type" className="mt-2 block w-full border border-black/20 bg-white px-4 py-3 font-sans text-sm font-normal outline-none transition focus:border-[#CF1C25] focus:ring-2 focus:ring-[#CF1C25]/15">
                  <option>General feedback</option>
                  <option>Suggestion</option>
                  <option>Correction</option>
                  <option>Question</option>
                  <option>Something I should cover</option>
                </select>
              </label>
              <label className="block font-sans text-sm font-bold">
                Your name <span className="font-normal text-black/45">(optional)</span>
                <input name="name" type="text" maxLength={100} className="mt-2 block w-full border border-black/20 bg-white px-4 py-3 font-sans text-sm font-normal outline-none transition focus:border-[#CF1C25] focus:ring-2 focus:ring-[#CF1C25]/15" placeholder="Name" />
              </label>
            </div>
            <label className="block font-sans text-sm font-bold">
              Email <span className="font-normal text-black/45">(optional, if you'd like a reply)</span>
              <input name="email" type="email" maxLength={254} className="mt-2 block w-full border border-black/20 bg-white px-4 py-3 font-sans text-sm font-normal outline-none transition focus:border-[#CF1C25] focus:ring-2 focus:ring-[#CF1C25]/15" placeholder="you@example.com" />
            </label>
            <label className="block font-sans text-sm font-bold">
              Your feedback
              <textarea name="message" required minLength={3} maxLength={5000} rows={7} className="mt-2 block w-full resize-y border border-black/20 bg-white px-4 py-3 font-sans text-sm font-normal leading-7 outline-none transition focus:border-[#CF1C25] focus:ring-2 focus:ring-[#CF1C25]/15" placeholder="What's on your mind?" />
            </label>

            {status === "success" && (
              <p role="status" aria-live="polite" className="border border-green-800/20 bg-green-900/5 px-4 py-3 font-sans text-sm text-green-900">
                Feedback sent. Thanks for taking the time to write!
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="border border-[#CF1C25]/25 bg-[#CF1C25]/5 px-4 py-3 font-sans text-sm text-[#A9161E]">
                {errorMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-5">
              <button type="submit" disabled={status === "sending"} className="inline-flex min-h-14 items-center gap-3 bg-[#CF1C25] px-6 py-4 font-sans text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#CF1C25] disabled:cursor-wait disabled:opacity-65 disabled:hover:translate-y-0 disabled:hover:shadow-sm">
                {status === "sending" ? "Sending..." : status === "success" ? "Send another" : "Send feedback"} <span aria-hidden="true">{status === "sending" ? "…" : "↗"}</span>
              </button>
              <p className="max-w-md font-sans text-xs leading-5 text-black/50">Your message will be sent to hello@samaadi.net.</p>
            </div>
          </form>
          <p className="mt-10 font-sans text-sm text-black/55">Prefer email? <a href="mailto:hello@samaadi.net" className="font-bold text-[#164E63] underline underline-offset-4 hover:text-[#CF1C25]">hello@samaadi.net</a></p>
        </div>
      </main>
    </>
  );
}
