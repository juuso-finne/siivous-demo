const getBaseUrl = () =>{
    const server = import.meta.env.VITE_BACKEND_URL || "https://siivous-backend.applybuild.app"
    const port = import.meta.env.VITE_BACKEND_PORT || 5000
    const baseUrl = `${server}:${port}/api`
    return baseUrl
}

export default getBaseUrl