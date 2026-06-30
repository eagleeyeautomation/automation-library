# Automation Library Deployment

This repository is ready for Vercel deployment as the reusable automation catalog.

## Runtime

- Node.js: `>=20.9.0`
- Package manager: `pnpm@11.7.0`
- Install command: `pnpm install --frozen-lockfile`
- Build command: `pnpm build`
- Check command: `pnpm check`

## Environment

Copy `.env.example` into the Vercel project settings.

```bash
NEXT_PUBLIC_APP_URL=https://automation-library.vercel.app
NEXT_PUBLIC_LIBRARY_OWNER=delivery@eagleeyeautomation.com
```

## Vercel Setup

1. Import `eagleeyeautomation/automation-library`.
2. Select the Next.js framework preset.
3. Set the install and build commands above.
4. Add the environment variables.
5. Deploy from `main`.

## Preflight

Run this before promoting a deployment:

```bash
pnpm install --frozen-lockfile
pnpm check
```
