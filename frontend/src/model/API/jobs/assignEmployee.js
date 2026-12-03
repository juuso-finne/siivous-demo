import getBaseUrl from '../getBaseUrl'
import apiQuery from '../apiQuery'

const assignEmployee = ({ token, jobId, employeeId }) => {
  const apiUrl = `${getBaseUrl()}/jobs/assign`

  return apiQuery({
    apiUrl,
    token,
    method: 'PATCH',
    body: {
      job_id: jobId,
      employee_id: employeeId,
    },
  })
}

export default assignEmployee
