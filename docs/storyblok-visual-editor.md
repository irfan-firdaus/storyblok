# Visual Editor

## Manual for visual editor

The detailed manual how to use VD: [Storyblok Visual Editor](https://www.storyblok.com/docs/manuals/visual-editor).

## How to use live edit (Storyblok Bridge) in the Visual Editor

- We implemented [Enable Draft Mode in Next.js for Storyblok Visual Editor](https://www.storyblok.com/tp/nextjs-draft-mode-visual-editor)
- In order to access live edit (bridge) functionality, URL with /preview has to be selected using the "Toggle preview url selection" gear button in the top right section of the Visual Editor
- When one uses live edit mode, toolbar or button clearly stating one is in the correct mode will be displayed
- Toolbar/button also have option to switch to Published only version on click
- Live edit mode does not work with the Published only version of the content.

## Local development with Visual Editor

- The Visual Editor uses the Storyblok Bridge script to handle communication between the iframe (your local site) and the Visual Editor interface.
- HTTPS is a requirement on your local development server to allow the Visual Editor to properly embed your frontend via iframe.
- The Visual Editor is working with local address https://localhost:`<ANY-PORT>`.
- Developes can use different ports at the same time, on the same space, in order to have a personalized Visual Editor preview.
- Preview URL is added at `https://app.storyblok.com/#/me/spaces/<SPACE-ID>/settings?tab=editor`.
- URL can be selected in the current space, top right section (gear wheel) "Toggle preview url selection".

## Local development with Visual Editor - browser configuration

- In order for VE to work with modern browsers, if using a localhost, a network access has to be granted in the browser settings for the particular address and port.
- Working out of the box with Safari.
- Google Chrome
    - When asked to allow Storyblok app to access localhost, click on allow.
    - If not asked, in address bar type `chrome://flags`, navigate to `Local Network Access` and enable it. It is an experimental feature though.
    - If nothing helps, try to reset all permissions in the browser.
    - Local network access can also be manually configured. Where it can be configured changes with different versions of Chrome.
- Edge: When asked to allow Storyblok app to access localhost, click on allow.
- As universal workaround, use [Ngrok](https://ngrok.com/) as the most sustainable solution.
