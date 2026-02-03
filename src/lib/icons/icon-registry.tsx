import { ComponentType, ReactElement, SVGProps } from 'react'

import { AddIcon, ArrowLeftIcon } from '@/assets/icons'

export const iconRegistry: Record<
    string,
    ComponentType<SVGProps<SVGSVGElement>>
> = {
    add: AddIcon,
    arrow: ArrowLeftIcon,
}

export function getIcon(name: string | undefined) {
    if (!name) return null
    return iconRegistry[name] ?? null
}

export function renderIcon(name: string | undefined): ReactElement | undefined {
    const Icon = getIcon(name)
    return Icon ? <Icon /> : undefined
}
