import { apiPlugin, storyblokInit } from '@storyblok/react/rsc'

import { Page } from '@/components/blocks/Page'
import { Teaser } from '@/components/blocks/Teaser'

export const storyblokComponents = {
    page: Page,
    teaser: Teaser,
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
    })()
}
