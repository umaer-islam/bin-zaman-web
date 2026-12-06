import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Award, MessageCircle, CheckCircle2, ArrowUpRight } from "lucide-react";
import { FLAGSHIP_PROJECT, createWhatsAppLink } from "../data/site-data";
import { SpotlightCard } from "./reactbits/SpotlightCard";
import { AnimatedCounter } from "./reactbits/AnimatedCounter";
import { SectionHeader } from "./ui/SectionHeader";
import { ActionButton } from "./ui/ActionButton";

gsap.registerPlugin(ScrollTrigger);

export function FlagshipProjectSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [selectedShares, setSelectedShares] = useState(1);
  const [isFullPayment, setIsFullPayment] = useState(true);

  const soldPercentage = Math.round(
    (FLAGSHIP_PROJECT.sharesSold / FLAGSHIP_PROJECT.totalShares) * 100
  );

  const estimatedTotal = new Intl.NumberFormat("en-IN").format(
    selectedShares * FLAGSHIP_PROJECT.pricePerShareBdt
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !progressBarRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: progressBarRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const dossierWhatsApp = createWhatsAppLink(
    `Assalamu Alaikum Bin Zaman Group, I am interested in ${selectedShares} share(s) (${estimatedTotal} BDT) via ${
      isFullPayment
        ? "Full Payment (Free Registration Offer)"
        : "Installment Inquiry"
    } for the 5 Katha Shuchona Model Town Land Share project.`
  );

  return (
    <section
      ref={sectionRef}
      id="current-project"
      aria-labelledby="project-heading"
      className="border-b border-[#E2E8F0] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <SectionHeader
              eyebrow="ACTIVE FLAGSHIP PROJECT"
              title={FLAGSHIP_PROJECT.title}
              description="Direct proportional ownership on a 5 Katha residential plot in Shuchona Model Town, Mohammadpur, Dhaka-1207."
            />
            <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#233C55]">
              <MapPin className="h-4 w-4 shrink-0 text-[#547083]" aria-hidden="true" />
              <span>{FLAGSHIP_PROJECT.location}</span>
            </p>
          </div>

          <ActionButton
            variant="primary"
            href={dossierWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book Office & Site Visit</span>
          </ActionButton>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Clean Share Tracker & Interactive Estimator */}
          <SpotlightCard className="h-full rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-7 sm:p-9 lg:col-span-7">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-semibold tracking-widest text-[#547083] uppercase">
                      SHARE AVAILABILITY
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-[#233C55] sm:text-2xl">
                      <AnimatedCounter target={FLAGSHIP_PROJECT.sharesSold} /> Sold
                      / <AnimatedCounter target={FLAGSHIP_PROJECT.sharesRemaining} />{" "}
                      Remaining{" "}
                      <span className="font-normal text-[#475569]">
                        of {FLAGSHIP_PROJECT.totalShares}
                      </span>
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1 font-mono text-xs font-semibold text-[#233C55]">
                    {soldPercentage}% BOOKED
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div
                    role="progressbar"
                    aria-valuenow={FLAGSHIP_PROJECT.sharesSold}
                    aria-valuemin={0}
                    aria-valuemax={FLAGSHIP_PROJECT.totalShares}
                    aria-label="5 of 30 Land Shares sold"
                    className="h-3.5 w-full overflow-hidden rounded-full border border-[#CBD5E1] bg-white p-0.5"
                  >
                    <div
                      ref={progressBarRef}
                      style={{ width: `${soldPercentage}%`, transformOrigin: "left" }}
                      className="h-full rounded-full bg-linear-to-r from-[#233C55] to-[#547083]"
                    />
                  </div>
                  <div className="mt-2.5 flex justify-between font-mono text-xs text-[#64748B]">
                    <span>5 Sold</span>
                    <span>25 Available</span>
                  </div>
                </div>

                {/* Interactive Share Estimator */}
                <div className="mt-8 rounded-xl border border-[#E2E8F0] bg-white p-6">
                  <div className="flex flex-col justify-between gap-4 border-b border-[#F1F5F9] pb-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-[#547083] uppercase">
                        SELECT SHARES
                      </p>
                      <p className="mt-1 text-2xl font-bold font-mono text-[#233C55]">
                        {estimatedTotal} BDT
                      </p>
                    </div>

                    <div
                      role="group"
                      aria-label="Number of shares"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1"
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setSelectedShares(num)}
                          aria-pressed={selectedShares === num}
                          className={`h-9 w-10 rounded-md font-mono text-xs font-bold transition-colors ${
                            selectedShares === num
                              ? "bg-[#233C55] text-white"
                              : "text-[#475569] hover:bg-white hover:text-[#233C55]"
                          }`}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Payment Option Toggle */}
                  <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div
                      role="group"
                      aria-label="Payment preference"
                      className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1"
                    >
                      <button
                        type="button"
                        onClick={() => setIsFullPayment(true)}
                        aria-pressed={isFullPayment}
                        className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          isFullPayment
                            ? "bg-[#233C55] text-white"
                            : "text-[#475569] hover:text-[#233C55]"
                        }`}
                      >
                        Full Payment
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsFullPayment(false)}
                        aria-pressed={!isFullPayment}
                        className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          !isFullPayment
                            ? "bg-[#233C55] text-white"
                            : "text-[#475569] hover:text-[#233C55]"
                        }`}
                      >
                        Installment Inquiry
                      </button>
                    </div>

                    <span className="font-mono text-xs font-semibold text-[#233C55]">
                      {isFullPayment
                        ? "Eligible: FREE Registration (1st 10 Buyers)"
                        : "Flexible Schedule Inquiry"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Right: Early-Bird Free Registration Card */}
          <div className="flex h-full flex-col justify-between rounded-2xl border border-[#233C55] bg-[#233C55] p-7 text-white sm:p-9 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white uppercase">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>EARLY-BIRD BENEFIT</span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                FREE Land Registration
              </h3>

              <p className="mt-3 text-base leading-relaxed text-[#E2E8F0]">
                {FLAGSHIP_PROJECT.earlyBirdOfferDetail}
              </p>

              <ul className="mt-7 space-y-3.5 text-sm text-[#F8FAFC]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#CBD5E1]"
                    aria-hidden="true"
                  />
                  <span>
                    Direct {FLAGSHIP_PROJECT.registrationTermBn} registration at
                    Sub-Registry
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#CBD5E1]"
                    aria-hidden="true"
                  />
                  <span>
                    3,50,000 BDT (3.5 Lakh BDT) per share on 5 Katha plot
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#CBD5E1]"
                    aria-hidden="true"
                  />
                  <span>
                    Verify original deeds & CS/SA/RS/BS Khatians before booking
                  </span>
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ActionButton variant="light" href="#contact" className="flex-1">
                <span>Reserve Visit</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ActionButton>
              <ActionButton
                variant="secondary"
                href={dossierWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 border-white/30 bg-white/10 text-white hover:border-white hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
