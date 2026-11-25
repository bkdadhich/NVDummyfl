
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { getCurrentUser, logoutUser } from "@/lib/demoAuth";

export default function BecomeProviderButton({
  children = "Become a Provider",
  className = "btn-style",
}) {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    const user = getCurrentUser();

    // Logged out: Open Freelancer login
    if (!user) {
      window.dispatchEvent(
        new CustomEvent("freevance:open-login", {
          detail: { role: "freelancer" },
        })
      );
      return;
    }

    // Freelancer: Redirect to edit profile
    if (user.role === "freelancer") {
      router.push("/freelancer/dashboard?tab=profile");
      return;
    }

    // Client: Open modal
    if (user.role === "client") {
      setShowModal(true);
    }
  };

  const handleRegisterAsProvider = () => {
    logoutUser();
    setShowModal(false);

    window.dispatchEvent(new Event("freevance-auth-change"));

    window.dispatchEvent(
      new CustomEvent("freevance:open-login", {
        detail: { role: "freelancer" },
      })
    );
  };

  return (
    <>
      {/* Reusable Become a Provider Button */}
      <button
        type="button"
        onClick={handleClick}
        className={className}
      >
        {children}
      </button>

      {/* Client Account Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/50 px-2 py-6 backdrop-blur-[3px]"
          onClick={() => setShowModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-[550px] rounded-[30px] bg-white px-7 pb-7 pt-8 shadow-2xl dark:bg-slate-900 sm:px-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute right-5 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200"
            >
              <X size={19} />
            </button>

            <h2 className="pr-10 text-[22px] font-bold text-slate-800 dark:text-white">
              Become a Provider
            </h2>

            <p className="mt-3 text-lg leading-[1.65] text-slate-500 dark:text-slate-300">
              You are signed in with a Client account. To offer services,
              register a Provider account with a different email address.
            </p>

            <button
              type="button"
              onClick={handleRegisterAsProvider}
              className="btn-style mt-4 inline-flex min-h-[56px] w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-base font-bold text-white"
            >
              Sign out and register as a Provider
            </button>
          </div>
        </div>
      )}
    </>
  );
}
