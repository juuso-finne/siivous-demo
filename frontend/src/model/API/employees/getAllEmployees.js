import getBaseUrl from '../getBaseUrl'
import apiQuery from '../apiQuery'

const getAllEmployees = (token) => {
  const apiUrl = `${getBaseUrl()}/employees`
  return apiQuery({ apiUrl, token })
}

export default getAllEmployees
