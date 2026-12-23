import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, Sparkles } from "lucide-react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvkrvbzk";

interface WaitlistFormProps {
  variant?: "placeholder" | "main";
  id?: string;
}

export function WaitlistForm({
  variant = "placeholder",
  id = "waitlist",
}: WaitlistFormProps) {
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setErrorMsg("");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      const data = (await response.json().catch(() => null)) as {
        errors?: Array<{ message?: string }>;
      } | null;
      const firstErr = data?.errors?.[0]?.message;
      setStatus("error");
      setErrorMsg(
        firstErr || "Could not submit right now. Please try again or WhatsApp us."
      );
    } catch {
      setStatus("error");
      setErrorMsg(
        "Network error while joining the waitlist. Please try again shortly."
      );
    }
  };

  const isMain = variant === "main";

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={
        isMain
          ? "mt-6 rounded-2xl border border-[#233c55]/14 bg-white/90 p-5 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.12)] sm:p-6"
          : "ph-rise mt-10 rounded-2xl border border-[#233c55]/14 p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.14)] sm:p-8"
      }
      style={
        isMain
          ? undefined
          : {
              background:
                "linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(248,250,252,0.84) 100%)",
              WebkitBackdropFilter: "blur(18px) saturate(150%)",
              backdropFilter: "blur(18px) saturate(150%)",
            }
      }
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#233c55]/10 pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3b74ad]">
            <Sparkles size={14} aria-hidden="true" />
            <span>Priority Launch &amp; Share Alerts</span>
          </div>
          <h2
            id={`${id}-title`}
            className="mt-1.5 text-xl font-semibold text-[#0f172a] sm:text-2xl"
          >
            Join the Waitlist
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[#547083]">
            Get notified first when our full platform launches, when new land
            share slots open at Al Qamar Palace (Zam Zam City, Dhaka), or for
            upcoming projects.
          </p>
        </div>
      </div>

      {status === "success" ? (
        <div
          role="status"
          className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-950 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-emerald-600"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                You&apos;re on the Bin Zaman Group waitlist!
              </p>
              <p className="mt-0.5 text-xs text-emerald-800">
                We&apos;ll reach out as soon as new share availability or
                platform updates go live.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="shrink-0 rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-medium text-emerald-900 transition-colors hover:bg-emerald-100"
          >
            Add another email
          </button>
        </div>
      ) : (
        <form
          action={FORMSPREE_ENDPOINT}
          method="POST"
          onSubmit={handleSubmit}
          className="mt-5 grid gap-3 sm:grid-cols-12"
        >
          <input
            type="hidden"
            name="_subject"
            value="Bin Zaman Group — New Waitlist Signup"
          />
          <input
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="sm:col-span-5">
            <label
              htmlFor={`${id}-email`}
              className="mb-1.5 block text-xs font-medium text-[#334155]"
            >
              Email address <span className="text-[#3b74ad]">*</span>
            </label>
            <div className="relative">
              <Mail
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748b]"
                aria-hidden="true"
              />
              <input
                id={`${id}-email`}
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                disabled={status === "submitting"}
                className="w-full rounded-xl border border-[#233c55]/20 bg-white/95 py-2.5 pl-10 pr-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#233c55] focus:outline-none focus:ring-2 focus:ring-[#233c55]/15 disabled:opacity-60"
              />
            </div>
          </div>

          <div className="sm:col-span-4">
            <label
              htmlFor={`${id}-message`}
              className="mb-1.5 block text-xs font-medium text-[#334155]"
            >
              Phone or note (optional)
            </label>
            <input
              id={`${id}-message`}
              type="text"
              name="message"
              placeholder="+880 1XXX-XXXXXX or shares needed"
              disabled={status === "submitting"}
              className="w-full rounded-xl border border-[#233c55]/20 bg-white/95 px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#233c55] focus:outline-none focus:ring-2 focus:ring-[#233c55]/15 disabled:opacity-60"
            />
          </div>

          <div className="flex items-end sm:col-span-3">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#233c55] px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_24px_-10px_rgba(35,60,85,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#192c40] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>
                {status === "submitting" ? "Joining..." : "Join Waitlist"}
              </span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          {status === "error" && errorMsg && (
            <p
              role="alert"
              className="sm:col-span-12 text-xs font-medium text-red-600"
            >
              {errorMsg}
            </p>
          )}
        </form>
      )}
    </section>
  );
}

export default WaitlistForm;
