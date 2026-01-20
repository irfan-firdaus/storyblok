/**
 * storyblokEditable helper for RSC components.
 * https://www.storyblok.com/docs/guides/nextjs/visual-preview
 * Usage in components:  return <div {...sbEditable(blok)}></div>
 */

import { storyblokEditable, type SbBlokData } from '@storyblok/react/rsc'

export const sbEditable = <T extends { _uid: string; component: string }>(
    blok: T
) => storyblokEditable(blok as unknown as SbBlokData)
