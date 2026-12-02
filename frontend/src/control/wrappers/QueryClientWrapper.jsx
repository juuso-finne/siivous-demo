import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const QueryClientWrapper = ({children}) => {
    const qClient = new QueryClient

    return (
    <QueryClientProvider client={qClient}>
        {children}
    </QueryClientProvider>
    )
}

export default QueryClientWrapper