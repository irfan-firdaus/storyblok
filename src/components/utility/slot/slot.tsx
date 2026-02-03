import {
    ReactNode,
    forwardRef,
    isValidElement,
    HTMLAttributes,
    cloneElement,
    ReactElement,
} from 'react'

import { mergeProps } from '@/utils/merge-props'

interface SlotProps extends HTMLAttributes<HTMLElement> {
    children: ReactNode
}

/** Use the `Slot` component to merge it's props onto the immediate child component. This is useful for creating flexible components, such as styling as Next's Link component as a Button.
 *
 * The `Slot` component takes all the props (like className, onClick, data-testid, etc.) passed to it and transfers them directly to the component rendered by its child.
 */
export const Slot = forwardRef<HTMLElement, SlotProps>(
    (props, forwardedRef) => {
        const { children, ...slotProps } = props

        if (!isValidElement(children)) {
            return null
        }

        const childProps = (children as ReactElement)
            .props as HTMLAttributes<HTMLElement>

        const mergedProps = mergeProps(slotProps, childProps)

        mergedProps.ref = forwardedRef

        return cloneElement(children, {
            ...mergedProps,
        })
    }
)

Slot.displayName = 'Slot'
