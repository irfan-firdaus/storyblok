import { StoryblokStory } from '@storyblok/react/rsc'
import { notFound } from 'next/navigation'

import { getStoryblokApi } from '@/lib/storyblok/storyblok'

export default async function Page({
    params,
}: {
    params: Promise<{ slug?: string[] }>
}) {
    const { slug = ['home'] } = await params

    const fullSlug = slug.join('/')
    const client = getStoryblokApi(false)

    let data
    try {
        const response = await client.get(`cdn/stories/${fullSlug}`, {
            version: 'published',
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

    /**
     * Regarding 'bridgeOptions', read more how it is used for visual editing in Storyblok here:
     * https://www.storyblok.com/docs/packages/storyblok-preview-bridge
     * https://www.storyblok.com/docs/guides/nextjs/content-modeling#handle-referenced-stories
     */

    return <StoryblokStory story={data.story} bridgeOptions={{}} />
}
