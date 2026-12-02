import { useQuery } from "@tanstack/react-query"
import getAllJobs from "../../model/API/jobs/getAllJobs"
import { Typography } from '@mui/material'

function Home() {

  const {data: jobs, isLoading} = useQuery({queryKey: ['getAllJobs'], queryFn: getAllJobs})

  return (
    !isLoading &&
    <ul>
      {jobs.map((job, i) => <li key = {i}><Typography>Job {job.job_id}: {job.job_status}</Typography></li>)}
    </ul>

  )
}

export default Home
