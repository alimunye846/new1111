import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function getBundle() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null, supabase };

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return { user, profile, supabase };
}

export async function requireUser() {
  const bundle = await getBundle();
  if (!bundle.user) redirect("/auth");
  return bundle;
}

export async function requireAdmin() {
  const bundle = await requireUser();
  if (!bundle.profile || bundle.profile.role !== "admin") redirect("/");
  return bundle;
}
