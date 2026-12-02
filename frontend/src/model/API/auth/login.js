import apiQuery from '../apiQuery'
import getBaseUrl from '../getBaseUrl'

const login = async (credentials) => {
    const apiUrl = `${getBaseUrl()}/auth/login`
    return apiQuery({apiUrl, body: credentials, method: 'POST'})
}

export default login