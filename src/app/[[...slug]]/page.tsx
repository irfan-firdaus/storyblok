import { StoryblokStory } from '@storyblok/react/rsc'
import type { ISbStoriesParams } from '@storyblok/react/rsc'
import { notFound } from 'next/navigation'

import { getStoryblokApi } from '@/lib/storyblok/storyblok'

interface StoryblokLink {
    slug: string
}

export async function generateStaticParams() {
    const sbParams: ISbStoriesParams = {
        version: 'published',
    }

    const storyblokApi = getStoryblokApi()

    const { data } = (await storyblokApi.get('cdn/links', sbParams)) as {
        data: { links: Record<string, StoryblokLink> }
    }

    return Object.values(data.links).map((link) => ({
        slug: link.slug === 'home' ? [] : link.slug.split('/'),
    }))
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug?: string[] }>
}) {
    const { slug } = await params
    const storyblokApi = getStoryblokApi()

    const slugName = slug ? slug.join('/') : 'home'

    try {
        const { data } = await storyblokApi.get(`cdn/stories/${slugName}`, {
            version: 'published',
        })

        const seo = data?.story?.content?.seo

        if (!seo) return {}

        return {
            title: seo.title,
            description: seo.description,
            openGraph: {
                title: seo.og_title,
                description: seo.og_description,
                images: seo.og_image ? [seo.og_image] : [],
            },
        }
    } catch {
        return {
            title: 'Kingspan group | Page Not Found',
            description: 'The requested page could not be found.',
        }
    }
}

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
