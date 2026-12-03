import { useContext, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material"
import { Link } from "react-router-dom"

import { authContext } from "../../control/wrappers/AuthContextWrapper"
import { useAssignEmployeeMutation } from "../../control/mutations/jobsMutations"
import getAllJobs from "../../model/API/jobs/getAllJobs"
import getAllEmployees from "../../model/API/employees/getAllEmployees"
import JobCard from "../components/JobCard"

function Home() {
  const { token } = useContext(authContext).contextValue.userData
  const [selectedEmployees, setSelectedEmployees] = useState({})

  const {
    data: jobs,
    isLoading: jobsLoading,
    isError: jobsError,
  } = useQuery({
    queryKey: ["getAllJobs"],
    queryFn: () => getAllJobs(token),
  })

  const {
    data: employees,
    isLoading: employeesLoading,
    isError: employeesError,
  } = useQuery({
    queryKey: ["getAllEmployees"],
    queryFn: () => getAllEmployees(token),
  })

  const assignmentMutation = useAssignEmployeeMutation()

  const handleAssignment = (jobId) => {
    const employeeId = selectedEmployees[jobId]

    if (employeeId) {
      assignmentMutation.mutate({ jobId, employeeId })
    }
  }

  const isLoading = jobsLoading || employeesLoading

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fa", py: 4 }}>
      <Container maxWidth="md">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={2}
          mb={3}
        >
          <Box>
            <Typography variant="h4" component="h1" fontWeight={700}>
              Cleaning jobs
            </Typography>
            <Typography color="text.secondary">
              Assign employees to upcoming work
            </Typography>
          </Box>
          <Button component={Link} to="/login" variant="outlined">
            Log in
          </Button>
        </Stack>

        {(jobsError || employeesError) && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Could not load jobs or employees.
          </Alert>
        )}

        {assignmentMutation.isError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {assignmentMutation.error.message}
          </Alert>
        )}

        {assignmentMutation.isSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Employee assigned successfully.
          </Alert>
        )}

        {isLoading && (
          <Stack alignItems="center" py={6}>
            <CircularProgress />
          </Stack>
        )}

        {!isLoading && jobs !== undefined && employees !== undefined && (
          <Stack spacing={2}>
            {jobs.map((job) => (
              <JobCard
                key={job.job_id}
                job={job}
                employees={employees}
                selectedEmployees={selectedEmployees}
                assignmentMutation={assignmentMutation}
                onEmployeeChange={(employeeId) =>
                  setSelectedEmployees((current) => ({
                    ...current,
                    [job.job_id]: employeeId,
                  }))
                }
                onAssign={() => handleAssignment(job.job_id)}
              />
            ))}

            {jobs.length === 0 && (
              <Alert severity="info">No cleaning jobs found.</Alert>
            )}
          </Stack>
        )}
      </Container>
    </Box>
  )
}

export default Home
