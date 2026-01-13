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

...and ensure you are using the most recent version of Yarn

```bash
corepack enable
```

Then install dependencies

```bash

```

Then install dependencies

```bash
pnpm install
```

## Configuration

Configure the environment variables in the [configuration](../src/config/) folder

Set the right Baseline version to target in the [esLint](../eslint.config.mjs) config

## Development

Finally, start developing

```bash
pnpm dev
```
