import Link from 'next/link'
import type { ElementType } from 'react'

import type { StoryblokMultilink } from '@/storyblok-base-types'

export interface ResolvedLink {
    /** The element to render: Next.js Link, 'a', or 'button' */
    as: ElementType
    /** The href for the link */
    href?: string
    /** Target attribute (_blank for external) */
    target?: '_blank' | '_self'
    /** Rel attribute (noopener noreferrer for external) */
    rel?: string
}

/**
 * Check if a URL is external (different domain)
 */
function isExternalUrl(url: string): boolean {
    if (!url) return false
    return url.startsWith('http://') || url.startsWith('https://')
}

/**
 * Resolves a Storyblok multilink field to the appropriate element type and props
 */
export function resolveLink(link?: StoryblokMultilink): ResolvedLink {
    // No link provided - render as button
    if (!link || !link.linktype || (!link.cached_url && !link.url)) {
        return { as: 'button' }
    }

    const { linktype, cached_url, url, target, anchor, email } = link
    const resolvedUrl = cached_url || url

    // Build the full URL with anchor if present
    const anchorSuffix = anchor ? `#${anchor}` : ''

    switch (linktype) {
        case 'story':
            // Internal link - use Next.js Link for client-side navigation
            return {
                as: Link,
                href: `/${resolvedUrl}${anchorSuffix}`,
                target,
            }

        case 'url': {
            // External URL - use regular anchor tag
            const isExternal =
                target === '_blank' || isExternalUrl(resolvedUrl)
            return {
                as: 'a',
                href: `${resolvedUrl}${anchorSuffix}`,
                target: isExternal ? '_blank' : target,
                rel: isExternal ? 'noopener noreferrer' : undefined,
            }
        }

        case 'email':
            return {
                as: 'a',
                href: `mailto:${email || resolvedUrl}`,
            }

        case 'asset':
            // Asset links (PDFs, etc.) - open in new tab
            return {
                as: 'a',
                href: resolvedUrl,
                target: '_blank',
                rel: 'noopener noreferrer',
            }

        default:
            return { as: 'button' }
    }
}
