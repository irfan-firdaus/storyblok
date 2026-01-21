import type { ReactNode } from 'react'

import '@/styles/globals.css'

import { ErrorBoundary } from '@/components/error-boundary'
import { Fallback } from '@/components/fallback'
import { StoryblokProvider } from '@/lib/storyblok/provider'

const RootLayout = ({
    children,
}: Readonly<{
    children: ReactNode
}>) => {
    return (
        <StoryblokProvider>
            <html lang="en">
                <ErrorBoundary fallback={<Fallback variant="global" />}>
                    <body>{children}</body>
                </ErrorBoundary>
            </html>
        </StoryblokProvider>
    )
}

export default RootLayout
