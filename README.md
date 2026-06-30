# Automation Library

Reusable automation patterns, templates, and delivery standards for Eagle Eye Automation.

## Purpose

This repository provides a deployable catalog of repeatable automation patterns used across client and internal builds.

## Local Development

```bash
pnpm install
pnpm dev
```

## Production

```bash
pnpm install --frozen-lockfile
pnpm check
pnpm start
```

## Deployment

This project is configured for Vercel.

- Node.js: `>=20.9.0`
- Package manager: `pnpm@11.7.0`
- Install command: `pnpm install --frozen-lockfile`
- Build command: `pnpm build`
- Check command: `pnpm check`

Set environment variables from `.env.example` in the deployment target.

See `DEPLOYMENT.md` for the full deployment checklist.
