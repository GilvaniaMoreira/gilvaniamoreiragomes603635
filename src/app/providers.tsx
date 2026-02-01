import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { Toaster } from 'sonner'

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
            staleTime: 1000 * 60 * 5, // 5 minutes
        },
    },
})

interface ProvidersProps {
    children: ReactNode
}

import { ConfirmDialogProvider } from '@/shared/components/ConfirmDialogProvider'

export function Providers({ children }: ProvidersProps) {
    return (
        <QueryClientProvider client={queryClient}>
            <ConfirmDialogProvider>
                {children}
            </ConfirmDialogProvider>
            <Toaster />
        </QueryClientProvider>
    )
}
