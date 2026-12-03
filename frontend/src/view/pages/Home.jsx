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
import { useNavigate } from "react-router-dom"

import { authContext } from "../../control/wrappers/AuthContextWrapper"
import { useAssignEmployeeMutation } from "../../control/mutations/jobsMutations"
import getAllJobs from "../../model/API/jobs/getAllJobs"
import getAllEmployees from "../../model/API/employees/getAllEmployees"
import JobCard from "../components/JobCard"

function Home() {
  const { contextValue } = useContext(authContext)
  const { token } = contextValue.userData
  const { internalLogout } = contextValue
  const navigate = useNavigate()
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

  const handleUnassignment = (jobId) => {
    setSelectedEmployees((current) => {
      const next = { ...current }
      delete next[jobId]
      return next
    })
    assignmentMutation.mutate({ jobId, employeeId: null })
  }

  const handleLogout = () => {
    internalLogout()
    navigate("/login")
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
              Siivoustyöt
            </Typography>
            <Typography color="text.secondary">
              Sijoittele työntekijät kohteisiin
            </Typography>
          </Box>
          <Button
            variant="outlined"
            onClick={handleLogout}
          >
            Kirjaudu ulos
          </Button>
        </Stack>

        {(jobsError || employeesError) && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Työt tai työntekijät eivät latautuneet.
          </Alert>
        )}

        {assignmentMutation.isError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {assignmentMutation.error.message}
          </Alert>
        )}

        {assignmentMutation.isSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {assignmentMutation.variables?.employeeId === null
              ? "Työntekijä poistettiin."
              : "Työntekijä sijoitettiin onnistuneesti."}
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
                onUnassign={() => handleUnassignment(job.job_id)}
              />
            ))}

            {jobs.length === 0 && (
              <Alert severity="info">Siivoustöitä ei löytynyt.</Alert>
            )}
          </Stack>
        )}
      </Container>
    </Box>
  )
}

export default Home
