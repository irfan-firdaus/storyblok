# Error handling

Errors are unavoidable, but gracefully catching - and reporting - errors is key to providing a good user experience. Implementing error handing at the start of the project can ensure errors are managed with minimal disruption throughout every phase of the project.

## API errors

It is recommended to add an interceptor to every API call to manage errors effectively. Interceptors can be used to catch and log errors originating from the API, as well as logging out unauthenticated users or sending requests to seamlessly refresh user's authentication tokens.

## Application errors

Catching errors thrown within the app and returning a helpful user message can decrease user frustration.

### Error boundaries

React provides a dedicated component, known as an error boundary, that can be used to catch errors that occur within the child components wrapped by the boundary component. The error boundary can then log the error as well as return a fallback UI. Error boundaries are very useful for ensuring that a critical error thrown in one part of the rendering tree does not break the entire page.

[React Error Boundary documentation](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)

### Next.js Route errors

To catch any errors thrown with a Next.js app it is recommended to add an error boundary - by adding a error.tsx file - to any route segment. This should be used to display a customised error page which displays helpful information as well as a go-forward action, such as refreshing the page or returning the user to the home screen.

[Next.js Error.tsx documentation](https://nextjs.org/docs/app/api-reference/file-conventions/error)

## Error tracking

It is important to track any errors that occur in production. All of Youwe's projects use Datadog to track application and server performance. However, additional logging should be added to track errors (as well as recording user behaviour) that occur both server- and client-side within your Next.js app. It is recommended front-end errors are logged, using a library such as [Datadog's Browser Logging SDK](https://docs.datadoghq.com/logs/log_collection/javascript/) or [Sentry.io](https://sentry.io/welcome/), and both a server and client logger hook is created.
