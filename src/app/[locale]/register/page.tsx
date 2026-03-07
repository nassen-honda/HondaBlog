import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { RegisterForm } from "./RegisterForm";
import { AuthCardToolbar } from "@/components/auth/AuthCardToolbar";

export default async function RegisterPage({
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
    <main className="min-h-screen w-full flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm rounded-2xl border border-black/10 dark:border-white/10 glass-elevated p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <h1 className="font-heading text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
            {dict.auth.register}
          </h1>
          <AuthCardToolbar locale={locale as Locale} dict={dict} />
        </div>
        <RegisterForm locale={locale as Locale} dict={dict} redirect={redirect} />
      </div>
    </main>
  );
}
