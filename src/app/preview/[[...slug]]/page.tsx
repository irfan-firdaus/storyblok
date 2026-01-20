import { StoryblokStory } from '@storyblok/react/rsc'
import { notFound } from 'next/navigation'

import { getStoryblokApi } from '@/lib/storyblok/storyblok'

export default async function PreviewPage({
    params,
}: {
    params: Promise<{ slug?: string[] }>
}) {
    const { slug = ['home'] } = await params

    const fullSlug = slug.join('/')
    const client = getStoryblokApi(true)

    let data
    try {
        const response = await client.get(`cdn/stories/${fullSlug}`, {
            version: 'draft',
        })
        data = response.data
    } catch (error: unknown) {
        if (
            typeof error === 'object' &&
            error !== null &&
            ('status' in error || 'response' in error)
        ) {
            const httpError = error as {
                status?: number
                response?: { status?: number }
            }
            if (
                httpError.status === 404 ||
                httpError.response?.status === 404
            ) {
                notFound()
            }
        }
        throw error
    }

    if (!data?.story) {
        notFound()
    }

    return <StoryblokStory story={data.story} bridgeOptions={{}} />
}
