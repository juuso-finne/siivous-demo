import { useContext, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material"

import { authContext } from "../../control/wrappers/AuthContextWrapper"
import { useAssignEmployeeMutation } from "../../control/mutations/jobsMutations"
import getAllJobs from "../../model/API/jobs/getAllJobs"
import getAllEmployees from "../../model/API/employees/getAllEmployees"
import JobCard from "../components/JobCard"
import { getJobConflicts } from "../../control/jobConflictController"

function JobAssignments() {
  const { token } = useContext(authContext).contextValue.userData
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
              Työt
            </Typography>
            <Typography color="text.secondary">
              Sijoittele työntekijät kohteisiin
            </Typography>
          </Box>
          <Button variant="outlined" onClick={() => navigate("/")}>
            Päävalikko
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
            {jobs.map((job) => {
              const selectedEmployeeId =
                selectedEmployees[job.job_id] ?? job.assigned_employee

              return (
                <JobCard
                  key={job.job_id}
                  job={job}
                  jobs={jobs}
                  employees={employees}
                  selectedEmployees={selectedEmployees}
                  conflicts={getJobConflicts({
                    job,
                    employeeId: selectedEmployeeId,
                    jobs,
                    selectedEmployees,
                  })}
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
              )
            })}

            {jobs.length === 0 && (
              <Alert severity="info">Siivoustöitä ei löytynyt.</Alert>
            )}
          </Stack>
        )}
      </Container>
    </Box>
  )
}

export default JobAssignments
