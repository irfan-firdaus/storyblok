'use client'

import { apiPlugin, storyblokInit } from '@storyblok/react/rsc'

import { storyblokComponents } from '@/lib/storyblok/storyblok'

const spaceRegion = process.env.STORYBLOK_SPACE_REGION || 'eu'

export const initStoryblokClient = () => {
    storyblokInit({
        accessToken: process.env.NEXT_PUBLIC_STORYBLOK_PREVIEW_ACCESS_TOKEN,
        use: [apiPlugin],
        components: storyblokComponents,
        apiOptions: {
            region: spaceRegion,
        },
    })
}
