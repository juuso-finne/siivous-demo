import { useQuery } from "@tanstack/react-query"
import getAllJobs from "../../model/API/jobs/getAllJobs"

function Home() {

  const {data: jobs, isLoading} = useQuery({queryKey: ['getAllJobs'], queryFn: getAllJobs})

  return (
    !isLoading &&
    <ul>
      {jobs.map((job, i) => <li key = {i}>Job {job.job_id}: {job.job_status}</li>)}
    </ul>

  )
}

export default Home
