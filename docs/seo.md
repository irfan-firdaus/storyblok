# SEO

## Metadata

Metatags provide useful information about a webpage to search engines and social media platforms. There are two techniques provided by Next.js for adding metadata - such as meta tags - to a web page. For static metadata we can export a MetaData object from either a page.tsx or layout.tsx file. The site's page data - including the metadata - will be dynamically generated and Next.js' generateMetadata function can be used to fetch content from the Storyblok.

[Next.js' Metadata documentation](https://nextjs.org/docs/app/building-your-application/optimizing/metadata)

## Robots.tsx

A basic SEO requirement for every site is the presence of a robots.txt file containing rules to tell search crawlers which URLs - if any - they can access. Normally these rules would be placed manually into a robots.txt file in the public folder, but Next.js provides the ability to dynamically configure them instead by adding a robots.tsx file in the root of the app folder.

[Next.js' Robot.txt documentation](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots)

## Image optimisation

Page speed is a very important metric for SEO, and images are often the largest - and therefore slowest - asset that will be delivered to the browser when rendering a webpage. Therefore a fast and performant site needs to ensure every image it serves minimises it's contribution to the overall page weight.

Next.js' Image component is a very useful tool in the developer's toolkit that brings a number of image optimisations together, most of which - such as compressing images to WEBP format - are applied out of the box. There are however a few attributes that should be added when using the Image component.

### Responsive images

One key technique is to ensure that every image rendered throughout the site has a sizes attribute in order to let the browser know which image size should be downloaded based on the viewport size.

### Lazy loading

By default all images added by the Image component will include the attribute "loading=lazy" in order to defer loading until the image becomes visible in the user's viewport. However, for any images that are placed 'above the fold' then this attribute should be switched to 'eager'.

[Next.js' Image component documentation](https://nextjs.org/docs/app/api-reference/components/image)

[Responsive images on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images)
