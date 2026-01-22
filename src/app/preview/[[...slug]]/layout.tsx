import { draftMode } from 'next/headers'

import { DraftToolbar } from '@/components/draft-toolbar'
import { StoryblokProvider } from '@/lib/storyblok/provider'

export default async function PreviewLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    const draft = await draftMode()
    const draftToolbarEnabled = process.env.DRAFT_TOOLBAR_ENABLED !== 'false'
    draft.enable()

    return (
        <StoryblokProvider>
            <DraftToolbar enabled={draftToolbarEnabled} />
            {children}
        </StoryblokProvider>
    )
}
