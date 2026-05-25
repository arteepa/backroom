import { createBrowserSupabaseClient, createServiceRoleSupabaseClient } from "@/lib/supabase/client";
import { getAdminEmail } from "@/lib/env";

export async function sendMagicLink(email: string, redirectTo?: string) {
  const supabase = createBrowserSupabaseClient();

  return supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: redirectTo,
      shouldCreateUser: false,
    },
  });
}

export async function bootstrapConfiguredAdmin() {
  const adminEmail = getAdminEmail();
  const supabase = createServiceRoleSupabaseClient();

  const { data: users, error: listUsersError } = await supabase.auth.admin.listUsers();

  if (listUsersError) {
    throw listUsersError;
  }

  const existingUser = users.users.find((user) => user.email?.toLowerCase() === adminEmail.toLowerCase());
  const user =
    existingUser ??
    (
      await supabase.auth.admin.createUser({
        email: adminEmail,
        email_confirm: true,
      })
    ).data.user;

  if (!user?.email) {
    throw new Error("Could not create or find configured admin user.");
  }

  const { error: upsertProfileError } = await supabase.from("profiles").upsert({
    email: user.email,
    id: user.id,
    name: user.email,
    role: "admin",
  });

  if (upsertProfileError) {
    throw upsertProfileError;
  }

  return user;
}
