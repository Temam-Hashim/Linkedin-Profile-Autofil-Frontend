import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { AppLogo } from "@/components/brand/AppLogo";
import { linkedInAuthUrl } from "@/api/auth";

export function LoginPage() {
  const [params] = useSearchParams();

  useEffect(() => {
    const err = params.get("error");
    if (err) {
      toast.error(decodeURIComponent(err));
    }
  }, [params]);

  const startLinkedIn = () => {
    window.location.assign(linkedInAuthUrl());
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-linear-to-br from-jp-blue-50 via-white to-jp-orange-50 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,color-mix(in_oklab,var(--color-jp-blue)_22%,transparent),transparent_50%),radial-gradient(circle_at_85%_10%,color-mix(in_oklab,var(--color-jp-orange)_18%,transparent),transparent_45%),radial-gradient(circle_at_50%_100%,color-mix(in_oklab,var(--color-jp-blue)_12%,transparent),transparent_55%)] dark:opacity-80" />

      <header className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8">
        <AppLogo to="/login" showTagline />
        <ThemeToggle />
      </header>

      <main className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 pb-24 pt-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="mb-3 inline-flex items-center rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-jp-blue ring-1 ring-jp-blue/20 dark:bg-zinc-900/70 dark:text-jp-orange dark:ring-jp-orange/25">
            LinkedIn import
          </p>
          <h1 className="text-balance text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            Bring your profile in seconds.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base text-zinc-600 dark:text-zinc-300">
            Sign in with LinkedIn, review your imported basics, then edit your AI-drafted headline, summary,
            experience, education, and skills before saving.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 w-full max-w-md"
        >
          <div className="rounded-3xl bg-white/90 p-8 shadow-2xl shadow-jp-blue/10 ring-1 ring-zinc-200/80 backdrop-blur-md dark:bg-zinc-900/75 dark:shadow-black/40 dark:ring-zinc-800/80">
            <div className="space-y-4">
              <Button className="w-full py-3 text-base" onClick={startLinkedIn} leftIcon={<LinkedInGlyph />}>
                Continue with LinkedIn
              </Button>
              <p className="text-center text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                We request basic profile and email. Sessions are stored securely; review your draft before sharing
                publicly.
              </p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

function LinkedInGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="currentColor"
        d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
      />
    </svg>
  );
}
