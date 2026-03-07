import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { locales, defaultLocale, type Locale } from "@/i18n/config";

const localePrefix = new RegExp(`^/(${locales.join("|")})(/|$)`);

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Skip static files and api
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (supabaseUrl && supabaseAnonKey) {
    try {
      const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet: { name: string; value: string }[]) {
            cookiesToSet.forEach(({ name, value }) =>
              response.cookies.set(name, value)
            );
          },
        },
      });
      await supabase.auth.getUser();
    } catch {
      // Continue without auth (e.g. Edge env or network issue)
    }
  }

  const hasLocale = localePrefix.test(pathname);
  if (hasLocale) {
    return response;
  }

  // Resolve preferred locale: cookie > Accept-Language > default
  let locale: Locale = defaultLocale;
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (cookieLocale && locales.includes(cookieLocale as Locale)) {
    locale = cookieLocale as Locale;
  } else {
    const acceptLang = request.headers.get("accept-language");
    if (acceptLang) {
      const preferred = acceptLang
        .split(",")
        .map((s) => s.split(";")[0].trim().slice(0, 2).toLowerCase());
      const found = locales.find(
        (l) => preferred.includes(l) || preferred.includes(l === "zh" ? "zh" : "en")
      );
      if (found) locale = found;
    }
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  const redirectResponse = NextResponse.redirect(url);
  response.cookies.getAll().forEach((c) => redirectResponse.cookies.set(c.name, c.value));
  return redirectResponse;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\.).*)"],
};
