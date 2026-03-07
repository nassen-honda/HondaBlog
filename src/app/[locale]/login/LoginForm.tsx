"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { useGlobalLoading } from "@/components/providers/GlobalLoadingProvider";

export function LoginForm({
  locale,
  dict,
  redirect,
}: {
  locale: Locale;
  dict: Dictionary;
  redirect?: string;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { show: showGlobalLoading, hide: hideGlobalLoading } = useGlobalLoading();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    showGlobalLoading();
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.signInWithPassword({ email, password });
      if (err) {
        const message =
          err.code === "invalid_credentials" || err.code === "email_not_confirmed"
            ? dict.auth.invalidCredentials
            : err.message;
        setError(message);
        return;
      }
      router.push(redirect || `/${locale}`);
      router.refresh();
    } finally {
      setLoading(false);
      hideGlobalLoading();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <p className="text-sm text-red-500 dark:text-red-400" role="alert">
          {error}
        </p>
      )}
      <div>
        <label htmlFor="login-email" className="label-base">
          {dict.auth.email}
        </label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          className="input-base"
        />
      </div>
      <div>
        <label htmlFor="login-password" className="label-base">
          {dict.auth.password}
        </label>
        <input
          id="login-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="current-password"
          className="input-base"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl py-2.5 font-medium bg-system-blue text-white hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-system-blue focus:ring-offset-2 dark:focus:ring-offset-surface"
      >
        {dict.auth.login}
      </button>
      <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
        <Link href={`/${locale}/register${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ""}`} className="text-system-blue hover:underline cursor-pointer">
          {dict.auth.register}
        </Link>
      </p>
    </form>
  );
}
