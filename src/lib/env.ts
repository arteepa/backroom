const publicSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publicSupabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const localMode = process.env.BACKROOM_LOCAL_MODE === "1";
const telegramBotToken = process.env.BACKROOM_TELEGRAM_BOT_TOKEN?.trim();
const telegramChatId = process.env.BACKROOM_TELEGRAM_CHAT_ID?.trim();

export function isLocalMode() {
  return localMode && process.env.VERCEL_ENV !== "production";
}

export function hasPublicSupabaseEnv() {
  return Boolean(publicSupabaseUrl && publicSupabaseAnonKey);
}

export function getPublicSupabaseEnv() {
  if (!publicSupabaseUrl || !publicSupabaseAnonKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY.");
  }

  return {
    supabaseAnonKey: publicSupabaseAnonKey,
    supabaseUrl: publicSupabaseUrl,
  };
}

export function getServerSupabaseEnv() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY.");
  }

  return {
    ...getPublicSupabaseEnv(),
    serviceRoleKey,
  };
}

export function getAdminEmail() {
  const adminEmail = process.env.BACKROOM_ADMIN_EMAIL;

  if (!adminEmail) {
    throw new Error("Missing BACKROOM_ADMIN_EMAIL.");
  }

  return adminEmail;
}

export function getTelegramNotificationEnv() {
  if (!telegramBotToken && !telegramChatId) {
    return null;
  }

  if (!telegramBotToken || !telegramChatId) {
    console.warn(
      "Telegram booking notifications are disabled. Set both BACKROOM_TELEGRAM_BOT_TOKEN and BACKROOM_TELEGRAM_CHAT_ID.",
    );
    return null;
  }

  return {
    botToken: telegramBotToken,
    chatId: telegramChatId,
  };
}
