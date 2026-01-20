'use server'

import { revalidatePath } from 'next/cache'
import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

/**
 * Server action to disable draft mode (preview mode) and redirect to the published version.
 *
 * @param pathname - The path to redirect to after disabling preview mode (without /preview prefix)
 *
 * Flow:
 * 1. Disables draft mode by clearing the draft mode cookie
 * 2. Revalidates the cache for the given path to ensure fresh data
 * 3. Redirects to the published version of the page
 */
export const disablePreviewAction = async (pathname: string) => {
    const draft = await draftMode()

    draft.disable()
    revalidatePath(pathname)
    redirect(pathname)
}
