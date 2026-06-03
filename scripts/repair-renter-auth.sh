#!/usr/bin/env bash
set -euo pipefail

EMAIL="${1:-}"
if [[ -z "$EMAIL" ]]; then
  echo "Usage: ./scripts/repair-renter-auth.sh <email>" >&2
  exit 1
fi

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [[ -z "${SUPABASE_SERVICE_ROLE_KEY:-}" || -z "${NEXT_PUBLIC_SUPABASE_URL:-}" ]]; then
  echo "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY." >&2
  exit 1
fi

EMAIL_LOWER="$(printf '%s' "$EMAIL" | tr '[:upper:]' '[:lower:]')"
EMAIL_SQL="$(printf "%s" "$EMAIL_LOWER" | sed "s/'/''/g")"

read_profile() {
  supabase db query --linked "
    select id, email, name, role, whatsapp_contact, created_by
    from public.profiles
    where lower(email) = '${EMAIL_SQL}'
    limit 1;
  " -o json
}

PROFILE_JSON="$(read_profile | node -pe "JSON.parse(require('fs').readFileSync(0,'utf8')).rows?.[0] ?? null")"

if [[ "$PROFILE_JSON" == "null" ]]; then
  echo "No profile found for $EMAIL_LOWER. Create the renter from /admin/users first." >&2
  exit 1
fi

OLD_PROFILE_ID="$(node -pe "JSON.parse(process.argv[1]).id" "$PROFILE_JSON")"
PROFILE_NAME="$(node -pe "JSON.parse(process.argv[1]).name" "$PROFILE_JSON")"
PROFILE_ROLE="$(node -pe "JSON.parse(process.argv[1]).role" "$PROFILE_JSON")"
PROFILE_WHATSAPP="$(node -pe "JSON.parse(process.argv[1]).whatsapp_contact ?? ''" "$PROFILE_JSON")"
PROFILE_CREATED_BY="$(node -pe "JSON.parse(process.argv[1]).created_by ?? ''" "$PROFILE_JSON")"

BOOKING_IDS="$(supabase db query --linked "
  select coalesce(string_agg(id::text, ','), '') as ids
  from public.bookings
  where requester_user_id = '${OLD_PROFILE_ID}';
" -o json | node -pe "JSON.parse(require('fs').readFileSync(0,'utf8')).rows?.[0]?.ids ?? ''")"

echo "Removing broken auth row for $EMAIL_LOWER..."
supabase db query --linked "
  update public.bookings
  set requester_user_id = null
  where requester_user_id = '${OLD_PROFILE_ID}';

  delete from auth.users
  where lower(email) = '${EMAIL_SQL}';
"

echo "Recreating auth user through Supabase Auth..."
CREATE_RESPONSE="$(curl -s -X POST "${NEXT_PUBLIC_SUPABASE_URL}/auth/v1/admin/users" \
  -H "apikey: ${SUPABASE_SERVICE_ROLE_KEY}" \
  -H "Authorization: Bearer ${SUPABASE_SERVICE_ROLE_KEY}" \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"${EMAIL_LOWER}\",\"email_confirm\":true}")"

NEW_USER_ID="$(node -pe "const r=JSON.parse(process.argv[1]); if(!r.id){console.error(r); process.exit(1)}; r.id" "$CREATE_RESPONSE")"

WHATSAPP_SQL="null"
if [[ -n "$PROFILE_WHATSAPP" ]]; then
  WHATSAPP_SQL="'$(printf "%s" "$PROFILE_WHATSAPP" | sed "s/'/''/g")'"
fi

CREATED_BY_SQL="null"
if [[ -n "$PROFILE_CREATED_BY" ]]; then
  CREATED_BY_SQL="'$PROFILE_CREATED_BY'"
fi

PROFILE_NAME_SQL="$(printf "%s" "$PROFILE_NAME" | sed "s/'/''/g")"

RELINK_SQL=""
if [[ -n "$BOOKING_IDS" ]]; then
  RELINK_SQL="update public.bookings set requester_user_id = '${NEW_USER_ID}' where id in ('$(printf '%s' "$BOOKING_IDS" | sed "s/,/','/g")');"
fi

echo "Restoring profile and relinking bookings..."
supabase db query --linked "
  insert into public.profiles (id, email, name, role, whatsapp_contact, created_by)
  values (
    '${NEW_USER_ID}',
    '${EMAIL_SQL}',
    '${PROFILE_NAME_SQL}',
    '${PROFILE_ROLE}',
    ${WHATSAPP_SQL},
    ${CREATED_BY_SQL}
  );

  ${RELINK_SQL}
"

echo "Repair complete for $EMAIL_LOWER"
echo "New auth user id: $NEW_USER_ID"
if [[ -n "$BOOKING_IDS" ]]; then
  echo "Relinked bookings: $BOOKING_IDS"
fi
