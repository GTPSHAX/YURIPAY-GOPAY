require('dotenv').config();

console.log('Environment variables loaded: ', process.env);

// Make sure the value of variable not same as example
let isPassed = true;
if (process.env.API_PUBLIC_KEY === 'pk_live_change_me_or_generate_in_dashboard') {
  console.warn('[WARN] API_PUBLIC_KEY is same as default value.');
  isPassed = false;
}
if (process.env.ADMIN_PASSWORD === 'buat_password_admin_yang_sangat_kuat_123') {
  console.error('[ALERT] ADMIN_PASSWORD is same as default value, please change it!');
  isPassed = false;
}
if (process.env.SESSION_SECRET === 'acak_string_rahasia_sesi_minimal_32_karakter_random') {
  console.error('[ALERT] SESSION_SECRET is same as default value, please change it!');
  isPassed = false;
}

if (!isPassed) {
  console.error('[ALERT] Environment variables are not set correctly, please check the logs above.');
  process.exit(1);
}

