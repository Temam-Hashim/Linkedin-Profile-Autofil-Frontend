import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useProfile } from "@/hooks/useProfile";
import { useSession } from "@/hooks/useSession";
import { createProfile, regenerateProfilePrefill, updateProfile } from "@/api/profile";
import { logout } from "@/api/auth";
import { ApiError } from "@/api/http";
import type { EducationItem, ExperienceItem } from "@/types/profile";
import { computeCompleteness } from "@/lib/profileCompleteness";
import { ProfileCard } from "./components/ProfileCard";
import { LinkedInImportNotice } from "./components/LinkedInImportNotice";
import { CompletenessBar } from "./components/CompletenessBar";
import { ExperienceEditor } from "./components/ExperienceEditor";
import { EducationEditor } from "./components/EducationEditor";
import { AppLogo } from "@/components/brand/AppLogo";
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { inputFieldClassName } from "@/lib/formClasses";
import { SkillsPicker } from "./components/SkillsPicker";

function normalizeExperience(raw: unknown): ExperienceItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((r) => r as Record<string, unknown>)
    .map((r) => ({
      title: String(r.title ?? ""),
      company: String(r.company ?? ""),
      startDate: r.startDate != null ? String(r.startDate) : "",
      endDate: r.endDate != null ? String(r.endDate) : "",
      description: r.description != null ? String(r.description) : "",
    }));
}

function normalizeSkills(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((s) => String(s)).filter(Boolean);
}

function normalizeEducation(raw: unknown): EducationItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((r) => r as Record<string, unknown>)
    .map((r) => ({
      school: String(r.school ?? ""),
      degree: String(r.degree ?? ""),
      fieldOfStudy: r.fieldOfStudy != null ? String(r.fieldOfStudy) : "",
      startDate: r.startDate != null ? String(r.startDate) : "",
      endDate: r.endDate != null ? String(r.endDate) : "",
      description: r.description != null ? String(r.description) : "",
    }));
}

export function ProfilePage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const sessionQ = useSession();
  const profileQ = useProfile();

  const [headline, setHeadline] = useState("");
  const [summary, setSummary] = useState("");
  const [experience, setExperience] = useState<ExperienceItem[]>([]);
  const [education, setEducation] = useState<EducationItem[]>([]);
  const [skills, setSkills] = useState<string[]>([]);

  useEffect(() => {
    if (sessionQ.data && !sessionQ.data.authenticated) {
      navigate("/login", { replace: true });
    }
  }, [sessionQ.data, navigate]);

  useEffect(() => {
    if (!profileQ.data) return;
    const { profile } = profileQ.data;
    setHeadline(profile?.headline ?? "");
    setSummary(profile?.summary ?? "");
    setExperience(normalizeExperience(profile?.experience));
    setEducation(normalizeEducation(profile?.education));
    setSkills(normalizeSkills(profile?.skills));
  }, [profileQ.data]);

  useEffect(() => {
    if (!profileQ.error) return;
    if (profileQ.error instanceof ApiError && profileQ.error.status === 401) {
      navigate("/login", { replace: true });
    }
  }, [profileQ.error, navigate]);

  const completeness = computeCompleteness({
    headline,
    summary,
    experience,
    education,
    skills,
  });

  const regenerateMutation = useMutation({
    mutationFn: regenerateProfilePrefill,
    onSuccess: async () => {
      toast.success("Profile draft regenerated — review and save");
      await queryClient.invalidateQueries({ queryKey: ["profile", "me"] });
    },
    onError: (e) => {
      const msg = e instanceof Error ? e.message : "Could not regenerate draft";
      toast.error(msg);
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        headline: headline.trim() || null,
        summary: summary.trim() || null,
        experience: experience.filter((e) => e.title.trim() && e.company.trim()),
        education: education.filter((e) => e.school.trim() && e.degree.trim()),
        skills,
      };
      if (profileQ.data?.profile) {
        return updateProfile(payload);
      }
      return createProfile(payload);
    },
    onSuccess: async () => {
      toast.success("Profile saved");
      await queryClient.invalidateQueries({ queryKey: ["profile", "me"] });
    },
    onError: (e) => {
      const msg = e instanceof Error ? e.message : "Save failed";
      toast.error(msg);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: async () => {
      await queryClient.invalidateQueries();
      navigate("/login", { replace: true });
    },
    onError: () => toast.error("Logout failed"),
  });

  const loading = sessionQ.isLoading || (profileQ.isLoading && !profileQ.isError);

  if (profileQ.isError && !(profileQ.error instanceof ApiError && profileQ.error.status === 401)) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Could not load profile</p>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Check that the API is running and you are signed in.
        </p>
        <Button className="mt-6" onClick={() => profileQ.refetch()}>
          Retry
        </Button>
      </div>
    );
  }

  if (loading || !profileQ.data) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="mb-8 flex items-center justify-between">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-10 w-24" />
        </div>
        <Skeleton className="h-40 w-full" />
        <div className="mt-8 space-y-3">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    );
  }

  const { user, profile } = profileQ.data;

  return (
    <div className="min-h-screen bg-linear-to-b from-jp-blue-50/80 via-white to-zinc-50 dark:from-zinc-950 dark:via-zinc-950 dark:to-zinc-950">
      <header className="sticky top-0 z-20 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/85">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:py-4">
          <AppLogo to="/profile" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              loading={logoutMutation.isPending}
              onClick={() => logoutMutation.mutate()}
            >
              Log out
            </Button>
          </div>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-4xl px-4 py-10"
      >
        <ProfileCard user={user} headline={headline} />

        <div className="mt-6">
          <LinkedInImportNotice />
        </div>

        <div className="mt-8 rounded-3xl border border-zinc-200/90 bg-white/90 p-6 shadow-xl shadow-zinc-900/5 ring-1 ring-zinc-100/80 dark:border-zinc-800/90 dark:bg-zinc-900/55 dark:shadow-black/40 dark:ring-zinc-800/60">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">Pre-filled profile (editable)</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Draft from LinkedIn basics + AI or templates. Edit everything, then save.
              </p>
            </div>
            <Button
              variant="ghost"
              className="shrink-0 self-start sm:self-center"
              loading={regenerateMutation.isPending}
              onClick={() => regenerateMutation.mutate()}
            >
              Regenerate draft
            </Button>
          </div>

          <div className="mt-6">
            <CompletenessBar value={completeness} />
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                Headline
              </label>
              <input
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g. Senior full-stack engineer · React · Node"
                className={`mt-2 ${inputFieldClassName}`}
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                Summary
              </label>
              <textarea
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={5}
                placeholder="Tell recruiters what you care about, your strengths, and what you are looking for next."
                className={`mt-2 ${inputFieldClassName} py-2.5`}
              />
            </div>

            <ExperienceEditor items={experience} onChange={setExperience} />

            <EducationEditor items={education} onChange={setEducation} />

            <div>
              <label className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">Skills</label>
              <div className="mt-2">
                <SkillsPicker value={skills} onChange={setSkills} />
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              className="min-w-[140px]"
              loading={saveMutation.isPending}
              onClick={() => saveMutation.mutate()}
            >
              Save profile
            </Button>
            {profile ? (
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                Last updated {new Date(profile.updatedAt).toLocaleString()}
              </span>
            ) : null}
          </div>
        </div>
      </motion.main>
    </div>
  );
}
