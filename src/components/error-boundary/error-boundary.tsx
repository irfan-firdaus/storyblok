'use client'

import { Component, type ReactNode } from 'react'

export interface ErrorBoundaryProps {
    children: ReactNode
    fallback?: ReactNode | ((error: Error, reset: () => void) => ReactNode)
    onError?: (error: Error, errorInfo: React.ErrorInfo) => void
    resetKeys?: Array<string | number>
}

interface ErrorBoundaryState {
    hasError: boolean
    error: Error | null
}

export class ErrorBoundary extends Component<
    ErrorBoundaryProps,
    ErrorBoundaryState
> {
    constructor(props: ErrorBoundaryProps) {
        super(props)
        this.state = { hasError: false, error: null }
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error }
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo)
        this.props.onError?.(error, errorInfo)
    }

    componentDidUpdate(prevProps: ErrorBoundaryProps) {
        if (
            this.state.hasError &&
            this.props.resetKeys &&
            prevProps.resetKeys
        ) {
            const hasResetKeyChanged = this.props.resetKeys.some(
                (key, index) => key !== prevProps.resetKeys?.[index]
            )

            if (hasResetKeyChanged) {
                this.reset()
            }
        }
    }

    reset = () => {
        this.setState({ hasError: false, error: null })
    }

    render() {
        if (this.state.hasError && this.state.error) {
            if (typeof this.props.fallback === 'function') {
                return this.props.fallback(this.state.error, this.reset)
            }

            if (this.props.fallback) {
                return this.props.fallback
            }

            return null
        }

        return this.props.children
    }
}
