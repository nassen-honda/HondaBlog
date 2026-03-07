import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { LoginForm } from "./LoginForm";

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ redirect?: string }>;
}) {
  const { locale } = await params;
  const { redirect } = await searchParams;
  const dict = getDictionary(locale as Locale);

  return (
    <main className="auth-page-container">
      <div className="w-full max-w-sm">
        <h1 className="font-heading text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
          {dict.auth.login}
        </h1>
        <LoginForm locale={locale as Locale} dict={dict} redirect={redirect} />
      </div>
    </main>
  );
}
