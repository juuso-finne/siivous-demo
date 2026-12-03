const getBaseUrl = () =>{
    const server = window.RUNTIME_CONFIG.VITE_BACKEND_URL
    const port = window.RUNTIME_CONFIG.VITE_BACKEND_PORT
    const baseUrl = `${server}:${port}/api`
    return baseUrl
}

export default getBaseUrl