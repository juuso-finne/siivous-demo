import getBaseUrl from '../getBaseUrl'
import apiQuery from '../apiQuery'

const getAllJobs = async (token) =>{
    const apiUrl = `${getBaseUrl()}/jobs`
    return apiQuery({apiUrl, token})
}

export default getAllJobs