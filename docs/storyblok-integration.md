# Storyblok integration

## Integrated using the vendor manuals

- [Integrate Next.js with Storyblok](https://www.storyblok.com/docs/guides/nextjs)
- [Visual Preview in Next.js](https://www.storyblok.com/docs/guides/nextjs/visual-preview)
- [Dynamic Routing in Next.js](https://www.storyblok.com/docs/guides/nextjs/dynamic-routing)

## Enable Draft Mode in Next.js for Storyblok Visual Editor

- In order to have the draft mode switcher in Visual Editor, the following is implemented
- [Enable Draft Mode in Next.js for Storyblok Visual Editor](https://www.storyblok.com/tp/nextjs-draft-mode-visual-editor)

### Can be implemented optionally

- [Control draft mode in the Visual Editor - auto disable draft mode when not in the Visual Editor](https://www.storyblok.com/tp/nextjs-draft-mode-visual-editor#control-draft-mode-in-the-visual-editor)

## Handle client components with server logic

- If a server component is imported within a client component, it gets treated as a client component, breaking access to server APIs
- Separating client logic and server logic within dedicated components by respecting client/server boundaries helps us avoiding this issue
- [Manual how to Handle client components with server logic](https://www.storyblok.com/tp/nextjs-draft-mode-visual-editor#handle-client-components-with-server-logic)

## Helpers

- In [Storyblok helpers](../src/lib/storyblok-helpers.ts) `sbEditable` is used to combine TS with `storyblokEditable` function.
    - Usage in components: `return <div {...sbEditable(blok)}></div>`

## Install storyblok CLI and use for typing

- User manual: [Storyblok CLI](https://www.storyblok.com/docs/packages/storyblok-cli)
- `npm i storyblok -g` (install globaly)
- `storyblok --version` (check if it is installed and version)
- `storyblok login` (use Token - always works and is more secure)
- `storyblok components pull --space <Space ID>`
- `storyblok types generate --space <Space ID>`
- Pulling components will create/update JSON files in the `<PROJECT_ROOT>.storyblok/components/<SPACE-ID>/`
- Pulling types will create/update TS files in the `<PROJECT_ROOT>.storyblok/types/<SPACE-ID>/`
- Types should be updated every time a new component is added or changed in the space.
