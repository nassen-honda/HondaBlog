"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { useGlobalLoading } from "@/components/providers/GlobalLoadingProvider";

export function RegisterForm({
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
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { show: showGlobalLoading, hide: hideGlobalLoading } = useGlobalLoading();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);
    showGlobalLoading();
    try {
      const supabase = createClient();
      const { error: err } = await supabase.auth.signUp({ email, password });
      if (err) {
        const isConfirmEmailError =
          err.code === "unexpected_failure" &&
          /confirmation email/i.test(err.message);
        setError(
          isConfirmEmailError ? dict.auth.confirmEmailSendFailed : err.message
        );
        return;
      }
      setMessage(dict.auth.registerConfirmEmail);
      router.refresh();
      const target = redirect || `/${locale}`;
      setTimeout(() => router.push(target), 2000);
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
      {message && (
        <p className="text-sm text-green-600 dark:text-green-400" role="status">
          {message}
        </p>
      )}
      <div>
        <label htmlFor="register-email" className="label-base">
          {dict.auth.email}
        </label>
        <input
          id="register-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          className="input-base"
        />
      </div>
      <div>
        <label htmlFor="register-password" className="label-base">
          {dict.auth.password}
        </label>
        <input
          id="register-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          autoComplete="new-password"
          className="input-base"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl py-2.5 font-medium bg-system-blue text-white hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer focus:outline-none focus:ring-2 focus:ring-system-blue focus:ring-offset-2 dark:focus:ring-offset-surface"
      >
        {dict.auth.register}
      </button>
      <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
        <Link href={`/${locale}/login${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ""}`} className="text-system-blue hover:underline cursor-pointer">
          {dict.auth.login}
        </Link>
      </p>
    </form>
  );
}
