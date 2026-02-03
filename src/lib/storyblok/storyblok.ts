import { apiPlugin, storyblokInit } from '@storyblok/react/rsc'

import { Button } from '@/components/blocks/button'
import { ContentCard } from '@/components/blocks/content-card'
import { Page } from '@/components/blocks/Page'
import { Teaser } from '@/components/blocks/Teaser'
import { VideoCard } from '@/components/blocks/video-card'
import { Fallback } from '@/components/fallback'

export const storyblokComponents = {
    page: Page,
    teaser: Teaser,
    button: Button,
    'content-card': ContentCard,
    'video-card': VideoCard,
}

export const getStoryblokApi = (preview = false) => {
    const accessToken = preview
        ? process.env.NEXT_PUBLIC_STORYBLOK_PREVIEW_ACCESS_TOKEN
        : process.env.STORYBLOK_PUBLIC_ACCESS_TOKEN

    const spaceRegion = process.env.STORYBLOK_SPACE_REGION || 'eu'

    return storyblokInit({
        accessToken,
        use: [apiPlugin],
        components: storyblokComponents,
        apiOptions: {
            region: spaceRegion,
        },
        enableFallbackComponent: true,
        customFallbackComponent: () =>
            Fallback({
                variant: 'component',
                title: 'Component not found',
                message: 'This Storyblok component could not be rendered.',
            }),
    })()
}
