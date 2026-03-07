import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { RegisterForm } from "./RegisterForm";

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
    <main className="w-full flex items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-black/10 dark:border-white/10 bg-white/90 dark:bg-white/5 shadow-xl p-6 md:p-8">
        <h1 className="font-heading text-2xl font-bold text-text-primary-light dark:text-text-primary-dark mb-6">
          {dict.auth.register}
        </h1>
        <RegisterForm locale={locale as Locale} dict={dict} redirect={redirect} />
      </div>
    </main>
  );
}
