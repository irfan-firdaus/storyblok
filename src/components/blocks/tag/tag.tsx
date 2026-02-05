import { renderIcon } from '@/lib/icons/icon-registry'
import { sbEditable } from '@/lib/storyblok/helpers'
import { Tag as TagBlok } from '@/storyblok-types'

interface TagProps {
    blok: TagBlok
}

export const Tag = ({ blok }: TagProps) => {
    const { variant, text, icon, size } = blok

    return (
        <div {...sbEditable(blok)} data-variant={variant} data-size={size}>
            {renderIcon(icon)}
            <span>{text}</span>
        </div>
    )
}
