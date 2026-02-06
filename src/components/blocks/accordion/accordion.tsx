import { Fallback } from '@/components/fallback'
import { sbEditable } from '@/lib/storyblok/helpers'
import  { Accordion as AccordionBlok, AccordionItem as AccordionBlokItem } from '@/storyblok-types'
interface AccordionProps {
    blok: AccordionBlok
}

export const Accordion = ({ blok }: AccordionProps) => {
    const { variant, name, items } = blok

    if (!items || items.length === 0) {
        return (
            <Fallback
                {...sbEditable(blok)}
                title="Accordion not available"
                message="Please add at least one accordion item."
            />
        )
    }

    return (
        <div {...sbEditable(blok)}>
            {items.map((item: AccordionBlokItem) => (
                <div key={item._uid} {...sbEditable(item)}>
                    <div
                        data-name={name}
                        data-variant={variant}
                        data-open={item.open}
                    >
                        {item.title}
                    </div>
                    {item.content}
                </div>
            ))}
        </div>
    )
}
