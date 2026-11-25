"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Globe2,
  MapPin,
  Share2,
  Star,
  BriefcaseBusiness,
} from "lucide-react";
import { getCurrentUser } from "@/lib/demoAuth";

const cardClass =
  "rounded-[22px] border border-slate-200 bg-white p-6 shadow-[0_10px_30px_rgba(20,35,70,0.045)] dark:border-slate-700 dark:bg-darkBackground";

function displayDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function PublicProviderProfile() {
  const router = useRouter();
  const [provider, setProvider] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Demo mode: load the signed-in provider's saved profile.
    // A production public profile should load by provider ID from the backend.
    const current = getCurrentUser();
    if (current?.role === "freelancer") setProvider(current);
  }, []);

  const skills = useMemo(() => {
    const values = provider?.capabilities || provider?.skills || [];
    return Array.isArray(values)
      ? values.filter(Boolean)
      : String(values).split(",").map((item) => item.trim()).filter(Boolean);
  }, [provider]);

  const languages = useMemo(() => {
    const values = provider?.languages || ["English"];
    return Array.isArray(values)
      ? values.filter(Boolean)
      : String(values).split(",").map((item) => item.trim()).filter(Boolean);
  }, [provider]);

  const qualifications = useMemo(() => {
    const values = provider?.qualifications || [];
    return Array.isArray(values)
      ? values.filter(Boolean)
      : String(values).split(";").map((item) => item.trim()).filter(Boolean);
  }, [provider]);

  const verifiedSkills = useMemo(() => {
    const values = provider?.verifiedSkills || [];
    return Array.isArray(values) ? values : [];
  }, [provider]);

  const initials = (provider?.name || "N")
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const headline =
    provider?.headline ||
    (provider?.category ? `${provider.category} specialist` : "Service provider");
  const joined = displayDate(
    provider?.createdAt || provider?.joinedAt || provider?.created_at
  );
  const rate = provider?.rate ? `$${provider.rate}/hr` : "On request";

  const shareProfile = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${provider?.name || "Provider"} | Freevance`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      // User cancelled the native share sheet.
    }
  };

  if (!provider) {
    return (
      <main className="min-h-[65vh] bg-slate-100 px-4 py-12 dark:bg-darkBackground">
        <div className="mx-auto max-w-5xl rounded-[22px] border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-darkBackground">
          <h1 className="text-xl font-bold text-darkBlue dark:text-white">
            Provider profile unavailable
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Sign in as a provider to preview this profile in the current demo.
          </p>
          <Link
            href="/"
            className="btn-style mt-5 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white"
          >
            Back to Freevance
          </Link>
        </div>
      </main>
    );
  }

  const profileDetails = [
    [MapPin, "From", provider.country || "—"],
    [CalendarDays, "Member since", joined],
    [Globe2, "Languages", languages.join(", ") || "—"],
    [
      Clock3,
      "Last delivery",
      provider.lastDelivery ? displayDate(provider.lastDelivery) : "—",
    ],
    [BriefcaseBusiness, "Hourly rate", rate],
  ];

  const stats = [
    ["0", "Projects completed"],
    ["0", "Milestones delivered"],
    ["0", "Repeat clients"],
    ["0", "Active now"],
  ];

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-darkBlue dark:bg-darkBackground dark:text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1368px]">
        <div className="mb-5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-primary dark:text-slate-300"
          >
            <ArrowLeft size={16} />
            Find Services
          </button>
          <span className="text-xs font-medium text-slate-400">
            Public provider profile
          </span>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[390px_minmax(0,1fr)]">
          <aside className="space-y-4">
            <section className={`${cardClass} text-center`}>
              <div className="relative mx-auto mb-5 flex h-[136px] w-[136px] items-center justify-center rounded-full bg-orange-600 text-[46px] font-bold text-white shadow-[0_12px_30px_rgba(20,35,70,0.14)]">
                {initials}
                <span className="absolute bottom-2 right-2 h-6 w-6 rounded-full border-[3px] border-white bg-emerald-500 dark:border-darkBlue" />
              </div>

              <h1 className="text-[26px] font-bold leading-tight tracking-tight">
                {provider.name || "Provider"}
              </h1>
              <p className="mt-1 text-base text-slate-500 dark:text-slate-400">
                {headline}
              </p>
              <span className="mt-4 inline-flex rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-bold text-blue-800 dark:bg-indigo-950 dark:text-indigo-200">
                New on Freevance
              </span>

              <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200 text-left dark:divide-slate-700 dark:border-slate-700">
                {profileDetails.map(([Icon, label, value]) => (
                  <div
                    key={label}
                    className="flex min-h-[50px] items-center justify-between gap-4 py-3 text-sm"
                  >
                    <span className="flex min-w-0 items-center gap-2.5 text-slate-500 dark:text-slate-400">
                      <Icon size={16} className="shrink-0" />
                      <span>{label}</span>
                    </span>
                    <strong className="max-w-[58%] text-right font-semibold text-darkBlue dark:text-white">
                      {value}
                    </strong>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={shareProfile}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-semibold text-darkBlue transition hover:border-primary hover:text-primary dark:border-slate-600 dark:text-slate-200"
              >
                <Share2 size={15} />
                {copied ? "Link copied" : "Share profile"}
              </button>
            </section>

            <section className={cardClass}>
              <h2 className="mb-3 text-lg font-bold">Verified skills</h2>
              {verifiedSkills.length ? (
                <div className="flex flex-wrap gap-2">
                  {verifiedSkills.map((skill, index) => (
                    <span
                      key={`${typeof skill === "string" ? skill : skill.name}-${index}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300"
                    >
                      <CheckCircle2 size={13} />
                      {typeof skill === "string" ? skill : skill.name}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  No skill tests passed yet.
                </p>
              )}
            </section>
          </aside>

          <div className="min-w-0 space-y-4">
            <section className={cardClass}>
              <h2 className="text-[26px] font-bold leading-tight tracking-tight">
                {headline}
              </h2>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map(([value, label]) => (
                  <div
                    key={label}
                    className="flex min-h-[110px] flex-col items-center justify-center rounded-[18px] border border-slate-200 bg-slate-100 px-3 py-4 text-center dark:border-slate-700 dark:bg-slate-800"
                  >
                    <p className="text-[28px] font-bold leading-none">{value}</p>
                    <p className="mt-3 text-sm leading-5 text-slate-500 dark:text-slate-400">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className={cardClass}>
              <h2 className="text-xl font-bold">About me</h2>
              <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-500 dark:text-slate-400">
                {provider.bio?.trim() ||
                  "This provider has not written a bio yet."}
              </p>
              <h3 className="mt-5 text-base font-bold">Skills</h3>
              <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
                {skills.length ? skills.join(", ") : "—"}
              </p>
              {qualifications.length > 0 && (
                <>
                  <h3 className="mt-5 text-base font-bold">Qualifications</h3>
                  <p className="mt-2 text-base text-slate-500 dark:text-slate-400">
                    {qualifications.join(", ")}
                  </p>
                </>
              )}
            </section>

            <section className={cardClass}>
              <h2 className="text-xl font-bold">Work history</h2>
              <p className="mt-3 text-base text-slate-500 dark:text-slate-400">
                No completed projects yet.
              </p>
            </section>

            <section className={cardClass}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold">Reviews</h2>
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-400">
                  <Star size={15} />
                  No reviews yet
                </span>
              </div>
              <p className="mt-3 text-base text-slate-500 dark:text-slate-400">
                No reviews yet.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
