import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentPropsWithoutRef } from 'react'

import { CheckIcon } from '@/assets/icons'
import { useControlledState } from '@/hooks/use-controlled-state'
import { cn } from '@/utils/cn'
import { WithRequired } from '@/utils/helpers'

import styles from './checkbox.module.css'

const checkboxVariants = cva(styles.base, {
    variants: {
        size: {
            medium: styles.medium,
            large: styles.large,
        },
    },
    defaultVariants: {
        size: 'medium',
    },
})

type CheckboxProps = Omit<
    ComponentPropsWithoutRef<'input'>,
    'size' | 'onChange'
> &
    VariantProps<typeof checkboxVariants> & {
        size?: 'medium' | 'large'
        onChange?: (value: boolean) => void
    }

/**
 * Checkboxes are used either singularly - to give a binary choice - or in a group so a user can select zero, one, or any number of options.
 */
export const Checkbox = ({
    id,
    className,
    checked: controlledChecked,
    defaultChecked,
    onChange,
    size = 'medium',
    ...props
}: CheckboxProps) => {
    const [checked, setChecked] = useControlledState<boolean>(
        controlledChecked,
        (value) => onChange?.(value),
        defaultChecked
    )

    const handleChange = () => setChecked(!checked)

    return (
        <div className={styles.wrapper}>
            <input
                type="checkbox"
                id={id}
                checked={checked}
                className={cn(checkboxVariants({ size }), className)}
                onChange={handleChange}
                {...props}
            />
            <span className={styles.inner} />
            {checked && (
                <span className={styles.checkbox}>
                    <CheckIcon />
                </span>
            )}
        </div>
    )
}

type CheckboxFieldProps = WithRequired<CheckboxProps, 'id'> & {
    label: string
}

export const CheckboxField = ({ label, id, ...props }: CheckboxFieldProps) => {
    const { required } = props

    return (
        <div className={cn(styles.field)}>
            <Checkbox id={id} {...props} />
            <label htmlFor={id}>
                {label}
                {required && (
                    <span aria-hidden="true" className={styles.required}>
                        *
                    </span>
                )}
            </label>
        </div>
    )
}
