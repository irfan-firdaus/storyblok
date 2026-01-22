# Set up

## Prerequisites

You will need to install the following as prerequisites to getting started:

- [Node Version Manager](https://github.com/nvm-sh/nvm)
- [PNPM (through Corepack)](https://pnpm.io/)
- [Node](https://nodejs.org/en/download/) v22 or higher

## Installing

Firstly, make sure you're using the correct version of Node:

```bash
nvm use
```

...and ensure you are using the most recent version of pnpm:

```bash
corepack enable
```

Then install dependencies:

```bash
pnpm install
```

### Set up Storyblok

If you haven't already, install Storyblok globally:

```bash
npm i storyblok -g
```

And to check that application is installed correctly:

```bash
storyblok --version
```

Finally log-in to Storyblok:

```bash
storyblok login
```

You will be prompted to log-in via email or Personal Access Token. The recommendation is to use a Personal Access Token, which can be generated in your [Storyblok account settings](https://app.storyblok.com/#/me/account?tab=token).

To test test that you are authenticated properly run:

```bash
pnpm sb:pull
```

## Configuration

Set up your environment variables by copying the [.env.template](../.env.template) file and renaming it to .env.local. The following .env variables should be configured:

### Storyblok Preview Access Token

`NEXT_PUBLIC_STORYBLOK_PREVIEW_ACCESS_TOKEN=<YOUR-SPACE-PREVIEW-TOKEN>`

### Storyblok Public Access Token

Set an optional Preview Token to access to draft and preview mode.

`NEXT_PUBLIC_STORYBLOK_PUBLIC_ACCESS_TOKEN=<YOUR-SPACE-PUBLIC-TOKEN>`

### Storyblok Space Region

Set the region that your Storyblok region is configured for. This can be 'eu', 'us', 'ap', 'ca' or 'cn'. The default is 'en'.

`STORYBLOK_SPACE_REGION=<YOUR-SPACE-REGION>`

### Storyblok Draft Toolbar

Toggle the visibility of the Draft Mode toolbar:

`DRAFT_TOOLBAR_ENABLED=<true/false>`

## Development

Finally, start developing:

```bash
pnpm dev
```

To use the preview mode within Storyblok's visual editor the application needs to be served via https. To do so, run this command instead:

```bash
pnpm dev:https
```

In order to access draft content locally, launch the application using via the '/preview' URL:

```bash
https://localhost:3000/preview
```

For more info, read "[Enable Draft Mode in Next.js for Storyblok Visual Editor](https://www.storyblok.com/tp/nextjs-draft-mode-visual-editor)"
