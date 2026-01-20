'use client'

import Link from 'next/link'
import { useEffect } from 'react'

import { paths } from '@/config/paths'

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
        <div>
            <h1>Something went wrong!</h1>
            <p>An unexpected error occurred while loading this page.</p>
            {error.digest && (
                <p>
                    <small>Error ID: {error.digest}</small>
                </p>
            )}
            <div>
                <button onClick={() => reset()}>Try again</button>
                <Link href={paths.home.getHref()}>Go to Home</Link>
            </div>
        </div>
    )
}
