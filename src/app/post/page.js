"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PostRequirementPage from "@/Component/requirements/PostRequirementPage.jsx";
import { getCurrentUser } from "@/lib/demoAuth";

export default function Page() {
  const [currentUser, setCurrentUser] = useState(undefined);

  useEffect(() => {
    const syncUser = () => {
      setCurrentUser(getCurrentUser());
    };

    syncUser();

    window.addEventListener("storage", syncUser);
    window.addEventListener("freevance-auth-change", syncUser);

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("freevance-auth-change", syncUser);
    };
  }, []);

  // Prevent incorrect content from flashing before session loads.
  if (currentUser === undefined) {
    return <div className="min-h-screen bg-slate-100 dark:bg-darkBackground" />;
  }

  // CLIENT: Show the requirement posting form.
  if (currentUser?.role === "client") {
    return <PostRequirementPage />;
  }

  // FREELANCER: Show provider information.
  if (currentUser?.role === "freelancer") {
    return (
      <main className="min-h-0 bg-bgWhite px-4 py-14 dark:bg-darkBackground sm:px-6">
        <div className="mx-auto max-w-[1400px] rounded-[24px] border border-slate-300 bg-white px-5 py-7 text-center shadow-[0_12px_40px_rgba(15,35,75,0.06)] dark:border-slate-700 dark:bg-slate-900 sm:px-8">
          <h1 className="text-xl font-bold text-slate-800 dark:text-white">
            Provider accounts respond to opportunities
          </h1>

          <p className="mt-3 text-base text-slate-500 dark:text-slate-300 sm:text-xl">
            To post a requirement, register a Client account with a different email.
          </p>

          <Link
            href="/projects"
            className="btn-style mt-5 inline-flex min-h-[54px] items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-bold text-white shadow-[0_10px_25px_rgba(252,48,48,0.22)] transition hover:-translate-y-0.5"
          >
            Browse Opportunities
          </Link>
        </div>
      </main>
    );
  }

  // LOGGED OUT: Show sign-in message.
  return (
    <main className="min-h-0 bg-bgWhite px-4 py-14 dark:bg-darkBackground sm:px-6">
      <div className="mx-auto max-w-[1400px] rounded-[24px] border border-slate-300 bg-white px-5 py-7 text-center shadow-[0_12px_40px_rgba(15,35,75,0.06)] dark:border-slate-700 dark:bg-slate-900 sm:px-8">
        <h1 className="text-xl font-bold text-slate-800 dark:text-white">
          Sign in to post a requirement
        </h1>

        <p className="mt-3 text-base text-slate-500 dark:text-slate-300 sm:text-xl">
          Log in to continue.
        </p>

        <button
          type="button"
          onClick={() =>
            window.dispatchEvent(
              new CustomEvent("freevance:open-login", {
                detail: { role: "client" },
              })
            )
          }
          className="btn-style mt-5 inline-flex min-h-[54px] items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-bold text-white shadow-[0_10px_25px_rgba(252,48,48,0.22)] transition hover:-translate-y-0.5"
        >
          Log in / Sign up
        </button>
      </div>
    </main>
  );
}
