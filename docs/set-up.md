# Set up

## Prerequisites

You will need to install the following as prerequisites to getting started:

- [Node Version Manager](https://github.com/nvm-sh/nvm)
- [PNPM (through Corepack)](https://pnpm.io/)
- [Node](https://nodejs.org/en/download/) v22 or higher

## Installing

Firstly, make sure you're using the correct version of node

```bash
nvm use
```

...and ensure you are using the most recent version of Pnpm

```bash
corepack enable
```

Then install dependencies

```bash
pnpm install
```

## Install storyblok CLI and use for typing

- `pnpm i storyblok -g` (install globaly)
- `storyblok --version` (check if it is installed and version)
- `storyblok login` (use Token - always works and is more secure)
- `storyblok components pull --space <Space ID>`
- `storyblok types generate --space <Space ID>`

## Set ENV vars

- create file .env.local
- Get access tokens here: `https://app.storyblok.com/#/me/spaces/<SPACE-ID>/settings?tab=api`
- add `NEXT_PUBLIC_STORYBLOK_PREVIEW_ACCESS_TOKEN=<YOUR-SPACE-PREVIEW-TOKEN>`.
    - Obligatory.
- add `STORYBLOK_PUBLIC_ACCESS_TOKEN=<YOUR-SPACE-PUBLIC-TOKEN>`.
    - Optional. Preview token already has access to draft and preview mode.
- add `DRAFT_TOOLBAR_ENABLED=false` if want to locally disable Draft Mode toolbar.
- add `STORYBLOK_SPACE_REGION=<YOUR-SPACE-REGION>`.
    - Can be 'eu', 'us', 'ap', 'ca', 'cn'. Default is 'en'.

## Configuration

Configure the environment variables in the [configuration](../src/config/) folder

Set the right Baseline version to target in the [esLint](../eslint.config.mjs) config

## Development

Finally, start developing

```bash
pnpm dev
```

In case preview in Visual Editor is needed, it works only with https

```bash
pnpm dev:https
```

As we implemented [Enable Draft Mode in Next.js for Storyblok Visual Editor](https://www.storyblok.com/tp/nextjs-draft-mode-visual-editor), in order to access draft content locally, one has to use the URL with preview in it.

```bash
https://localhost:3000/preview
```
