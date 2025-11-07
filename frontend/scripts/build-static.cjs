'use strict';

/**
 * Ensures that the static Next.js build can run without real secrets by
 * mirroring the placeholders defined in Dockerfile.static. When developers
 * provide their own env vars (CI, local .env), those win automatically.
 */
const path = require('path');
const { spawn } = require('child_process');

// Always force static export behaviour.
process.env.NEXT_STATIC_EXPORT = 'true';

const placeholderEnv = {
  NEXT_PUBLIC_SUPABASE_URL: 'https://placeholder.supabase.co',
  NEXT_PUBLIC_SUPABASE_ANON_KEY: 'anon-placeholder',
  NEXT_PUBLIC_API_URL: 'http://localhost:8000',
  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: 'maps-placeholder',
};

for (const [key, value] of Object.entries(placeholderEnv)) {
  if (!process.env[key] || process.env[key].length === 0) {
    process.env[key] = value;
  }
}

const nextBin =
  process.platform === 'win32'
    ? path.join(__dirname, '..', 'node_modules', '.bin', 'next.cmd')
    : path.join(__dirname, '..', 'node_modules', '.bin', 'next');

const child = spawn(nextBin, ['build'], {
  stdio: 'inherit',
});

child.on('exit', code => {
  process.exit(code);
});

child.on('error', err => {
  console.error(err);
  process.exit(1);
});
