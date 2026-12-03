const getBaseUrl = () =>{
    const server = import.meta.env.VITE_BACKEND_URL || "https://siivous-backend.applybuild.app"
    const port = import.meta.env.VITE_BACKEND_PORT

    if (port === undefined){
        return `${server}/api`
    }

    return `${server}:${port}/api`
}

export default getBaseUrl