import getBaseUrl from '../getBaseUrl'
import apiQuery from '../apiQuery'

const getAllJobs = async () =>{
    const apiUrl = `${getBaseUrl()}/jobs`
    return apiQuery({apiUrl})
}

export default getAllJobs