'use client'

import { useEffect } from 'react'

import { Fallback } from '@/components/fallback'

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error(error)
    }, [error])

    return (
        <Fallback
            variant="global"
            title="Something went wrong"
            message={
                error.digest
                    ? `An unexpected error occurred. Error ID: ${error.digest}`
                    : 'An unexpected error occurred while loading this page.'
            }
            reset={reset}
            showHomeLink
        />
    )
}
