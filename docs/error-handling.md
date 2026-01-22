# Error handling

Errors are unavoidable, but gracefully catching - and reporting - errors is key to providing a good user experience. Implementing error handing at the start of the project can ensure errors are managed with minimal disruption throughout every phase of the project.

## Error handling architecture

This project implements a multi-layered error handling approach:

| Layer | File/Component | Purpose |
|-------|---------------|---------|
| Global error page | `src/app/error.tsx` | Catches unhandled route errors |
| 404 page | `src/app/not-found.tsx` | Handles missing pages |
| Runtime error boundary | `src/components/error-boundary/` | Catches React runtime errors |
| Storyblok fallback | `src/lib/storyblok/storyblok.ts` | Handles missing/unknown CMS components |
| Fallback component | `src/components/fallback/` | Unified UI for all error states |

## Fallback component

The `Fallback` component provides consistent styling for all error states. It supports two variants:

### Component-level (`variant="component"`)

Used for component-level errors (e.g., missing Storyblok components):

```tsx
<Fallback
    variant="component"
    title="Component not found"
    message="This component could not be rendered."
/>
```

### Global-level (`variant="global"`)

Used for full-page errors (404, 500, etc.):

```tsx
<Fallback
    variant="global"
    title="Something went wrong"
    message="An unexpected error occurred."
    reset={reset}
    showHomeLink
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'component' \| 'global'` | `'component'` | Visual style variant |
| `layout` | `'stacked' \| 'horizontal'` | `'stacked'` | Layout direction |
| `title` | `string` | Based on variant | Error title |
| `message` | `string` | Based on variant | Error description |
| `reset` | `() => void` | - | Shows "Try again" button |
| `showHomeLink` | `boolean` | `false` | Shows "Go to Home" link |
| `children` | `ReactNode` | - | Additional action elements |

## Error boundary

The `ErrorBoundary` component wraps the app body in `layout.tsx` to catch runtime React errors:

```tsx
<ErrorBoundary fallback={<Fallback variant="global" />}>
    <body>{children}</body>
</ErrorBoundary>
```

Features:
- Catches errors during rendering
- Supports function fallback with `error` and `reset` parameters
- Supports `resetKeys` for automatic reset on prop changes
- Optional `onError` callback for logging

## Storyblok fallback

Unknown or missing Storyblok components render the fallback component automatically:

```tsx
// src/lib/storyblok/storyblok.ts
storyblokInit({
    enableFallbackComponent: true,
    customFallbackComponent: () =>
        Fallback({
            variant: 'component',
            title: 'Component not found',
            message: 'This Storyblok component could not be rendered.',
        }),
})
```

## Testing error states

1. **404 page**: Navigate to a non-existent route (e.g., `/this-page-does-not-exist`)
2. **Error page**: Throw an error in a page component
3. **Storyblok fallback**: Add an unknown component type in Storyblok CMS

## API errors

It is recommended to add an interceptor to every API call to manage errors effectively. Interceptors can be used to catch and log errors originating from the API, as well as logging out unauthenticated users or sending requests to seamlessly refresh user's authentication tokens.

## Error tracking

It is important to track any errors that occur in production. All of Youwe's projects use Datadog to track application and server performance. However, additional logging should be added to track errors (as well as recording user behaviour) that occur both server- and client-side within your Next.js app. It is recommended front-end errors are logged, using a library such as [Datadog's Browser Logging SDK](https://docs.datadoghq.com/logs/log_collection/javascript/) or [Sentry.io](https://sentry.io/welcome/), and both a server and client logger hook is created.
