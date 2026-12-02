const getBaseUrl = () =>{
    const server = import.meta.env.VITE_BACKEND_URL
    const port = import.meta.env.VITE_BACKEND_PORT
    const baseUrl = `${server}:${port}/api`
    return baseUrl
}

export default getBaseUrl