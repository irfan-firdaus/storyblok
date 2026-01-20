// This is a demo componment, that should be removed later
import { sbEditable } from '@/lib/storyblok/helpers'
import type { Teaser as TeaserType } from '@/storyblok-types'

export const Teaser = ({ blok }: { blok: TeaserType }) => {
    return (
        <div className="" {...sbEditable(blok)}>
            <h2>{blok.headline}</h2>
        </div>
    )
}
