import { Fallback } from '@/components/fallback'
import { sbEditable } from '@/lib/storyblok/helpers'
import type { VideoCard as VideoCardType } from '@/storyblok-types'

interface VideoProps {
    blok: VideoCardType
}

export const VideoCard = ({ blok }: VideoProps) => {
    const videoSrc = blok.source?.filename

    if (!videoSrc) {
        return (
            <Fallback
                variant="component"
                title="Video not available"
                message="No video source has been provided."
            />
        )
    }

    return (
        <div
            {...sbEditable(blok)}
            style={{ maxWidth: '300px', margin: 'auto' }}
        >
            <video
                style={{ width: '100%' }}
                src={videoSrc}
                autoPlay={blok.autoplay}
                muted={blok.autoplay}
                controls
                playsInline
                aria-label={blok.playLabel}
            />
            <span>{blok.progressLabel}</span>
            {blok.variant === 'detailed' && <span>{blok.fullscreenLabel}</span>}
            <span>{blok.muteLabel}</span>
            <span>{blok.playLabel}</span>
        </div>
    )
}
