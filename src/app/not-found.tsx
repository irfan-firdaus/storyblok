import { Fallback } from '@/components/fallback'

export default function NotFound() {
    return (
        <Fallback
            variant="global"
            title="404 - Page not found"
            message="Sorry, the page you are looking for does not exist."
            showHomeLink
        />
    )
}
