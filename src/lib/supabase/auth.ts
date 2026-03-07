import { createClient } from "./server";

export type UserRole = "user" | "admin";

export async function getCurrentUser() {
  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export async function getCurrentUserRole(): Promise<UserRole | null> {
  const user = await getCurrentUser();
  if (!user) return null;
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();
  return (data?.role as UserRole) ?? "user";
}

export async function requireAdmin() {
  const role = await getCurrentUserRole();
  if (role !== "admin") return false;
  return true;
}
