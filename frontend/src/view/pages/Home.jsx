import { useContext, useState } from "react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material"
import { Link } from "react-router-dom"

import { authContext } from "../../control/wrappers/AuthContextWrapper"
import getAllJobs from "../../model/API/jobs/getAllJobs"
import getAllEmployees from "../../model/API/employees/getAllEmployees"
import assignEmployee from "../../model/API/jobs/assignEmployee"

const formatDateTime = (value) =>
  new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))

function Home() {
  const { token } = useContext(authContext).contextValue.userData
  const queryClient = useQueryClient()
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

  const assignmentMutation = useMutation({
    mutationFn: (assignment) => assignEmployee({ token, ...assignment }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllJobs"] })
    },
  })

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
            {jobs.map((job) => {
              const assignedEmployee = employees.find(
                (employee) => employee.employee_id === job.assigned_employee,
              )
              const selectedEmployee =
                selectedEmployees[job.job_id] ?? job.assigned_employee ?? ""
              const isSaving =
                assignmentMutation.isPending &&
                assignmentMutation.variables?.jobId === job.job_id

              return (
                <Box
                  key={job.job_id}
                  sx={{
                    bgcolor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    p: 2.5,
                  }}
                >
                  <Stack
                    direction={{ xs: "column", md: "row" }}
                    justifyContent="space-between"
                    alignItems={{ xs: "stretch", md: "center" }}
                    spacing={2}
                  >
                    <Box sx={{ flex: 1, minWidth: 220 }}>
                      <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
                        <Typography variant="h6" component="h2">
                          Job #{job.job_id}
                        </Typography>
                        <Chip
                          label={job.job_status}
                          size="small"
                          color={job.job_status === "complete" ? "success" : "default"}
                        />
                      </Stack>
                      <Typography variant="body2" color="text.secondary">
                        {formatDateTime(job.job_start)} — {formatDateTime(job.job_end)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Location: {job.x_coord}, {job.y_coord}
                      </Typography>
                      {assignedEmployee && (
                        <Typography variant="body2" sx={{ mt: 0.5 }}>
                          Currently assigned: {assignedEmployee.employee_name}
                        </Typography>
                      )}
                    </Box>

                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1}
                      sx={{ width: { xs: "100%", md: "auto" } }}
                    >
                      <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 220 } }}>
                        <InputLabel id={`employee-${job.job_id}-label`}>
                          Employee
                        </InputLabel>
                        <Select
                          labelId={`employee-${job.job_id}-label`}
                          label="Employee"
                          value={selectedEmployee}
                          onChange={(event) =>
                            setSelectedEmployees((current) => ({
                              ...current,
                              [job.job_id]: event.target.value,
                            }))
                          }
                        >
                          {employees.map((employee) => (
                            <MenuItem
                              key={employee.employee_id}
                              value={employee.employee_id}
                            >
                              {employee.employee_name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <Button
                        variant="contained"
                        disabled={!selectedEmployee || isSaving}
                        onClick={() => handleAssignment(job.job_id)}
                        sx={{ minWidth: 100 }}
                      >
                        {isSaving ? <CircularProgress size={22} color="inherit" /> : "Assign"}
                      </Button>
                    </Stack>
                  </Stack>
                </Box>
              )
            })}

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
