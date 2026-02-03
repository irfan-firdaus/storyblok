import { cn } from '@/utils/cn'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyProps = Record<string, any>

const isHandler = (name: string) => /^on[A-Z]/.test(name)

export const mergeProps = (parentProps: AnyProps, childProps: AnyProps) => {
    const overrideProps = { ...childProps }

    for (const propName in childProps) {
        const parentPropValue = parentProps[propName]
        const childPropValue = childProps[propName]

        if (isHandler(propName)) {
            if (childPropValue && parentPropValue) {
                overrideProps[propName] = (...args: unknown[]) => {
                    childPropValue?.(...args)
                    parentPropValue?.(...args)
                }
            } else if (parentPropValue) {
                overrideProps[propName] = parentPropValue
            }
        } else if (propName === 'style') {
            overrideProps[propName] = { ...parentPropValue, ...childPropValue }
        } else if (propName === 'className') {
            overrideProps[propName] = cn(parentPropValue, childPropValue)
        }
    }

    return { ...parentProps, ...overrideProps }
}
