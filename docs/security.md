# Security

## Content Security Policy (CSP)

Content Security Policy headers can be set directly within the next.config.js file.

```js
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: 'frame-ancestors 'none'',
          },
        ],
      },
    ]
  },
}
```

More information on configuring CSP can be found in [Youwe's Confluence](https://confluence.youweagency.com/spaces/MN/pages/379519524/Configure+Content+Security+Policy).

## Cross-site Forgery Requests (CSFR)

Any API route created within the Next.js app should be configured to prevent cross-site forgery requests.

## Cross-site Scripting (XSS)

To protect against the risk of cross-site scripting attacks any input from users should be sanitised before displaying them in the application.

## Updating project dependencies

Ensuring that all the packages required by the project are up to date is an essential part of maintaining a site's security. To check for any potentially insecure packages you can run the following command:

```bash
yarn npm audit
```

[Yarn audit](https://yarnpkg.com/cli/npm/audit)
