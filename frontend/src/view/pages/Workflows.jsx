import { useContext, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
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

import { authContext } from "../../control/wrappers/AuthContextWrapper"
import { useAssignEmployeeMutation } from "../../control/mutations/jobsMutations"
import { buildWorkflows } from "../../control/workflowController"
import getAllJobs from "../../model/API/jobs/getAllJobs"
import getAllEmployees from "../../model/API/employees/getAllEmployees"

const formatDateTime = (value) =>
  new Intl.DateTimeFormat("fi-FI", {
    day: "numeric",
    month: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value))

function Workflows() {
  const { token } = useContext(authContext).contextValue.userData
  const navigate = useNavigate()
  const [selectedEmployees, setSelectedEmployees] = useState({})
  const [batchError, setBatchError] = useState("")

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

  const handleAssignWorkflow = async (workflowIndex, workflow) => {
    const employeeId = selectedEmployees[workflowIndex]
    if (!employeeId) return

    setBatchError("")
    try {
      await Promise.all(
        workflow.map((job) =>
          assignmentMutation.mutateAsync({
            jobId: job.job_id,
            employeeId,
          }),
        ),
      )
    } catch (error) {
      setBatchError(error.message || "Työkokonaisuuden sijoitus epäonnistui.")
    }
  }

  const handleUnassignWorkflow = async (workflow) => {
    setBatchError("")
    try {
      await Promise.all(
        workflow.map((job) =>
          assignmentMutation.mutateAsync({
            jobId: job.job_id,
            employeeId: null,
          }),
        ),
      )
    } catch (error) {
      setBatchError(error.message || "Työntekijöiden poisto epäonnistui.")
    }
  }

  const isLoading = jobsLoading || employeesLoading
  const workflows = jobs ? buildWorkflows(jobs) : []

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
              Työkokonaisuudet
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

        {batchError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {batchError}
          </Alert>
        )}

        {assignmentMutation.isSuccess && !batchError && (
          <Alert severity="success" sx={{ mb: 2 }}>
            Työkokonaisuus päivitettiin.
          </Alert>
        )}

        {isLoading && (
          <Stack alignItems="center" py={6}>
            <CircularProgress />
          </Stack>
        )}

        {!isLoading && jobs !== undefined && employees !== undefined && (
          <Stack spacing={2}>
            {workflows.map((workflow, workflowIndex) => {
              const assignedEmployeeIds = workflow
                .map((job) => job.assigned_employee)
                .filter((employeeId) => employeeId !== null)
              const commonEmployeeId =
                assignedEmployeeIds.length === workflow.length &&
                assignedEmployeeIds.every(
                  (employeeId) => employeeId === assignedEmployeeIds[0],
                )
                  ? assignedEmployeeIds[0]
                  : ""
              const selectedEmployeeId =
                selectedEmployees[workflowIndex] ?? commonEmployeeId

              const hasAssignedEmployee = workflow.some(
                (job) => job.assigned_employee !== null,
              )

              const firstJob = workflow[0]
              const lastJob = workflow[workflow.length - 1]

              return (
                <Box
                  key={`${firstJob.job_id}-${workflowIndex}`}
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
                    alignItems={{ xs: "stretch", md: "flex-start" }}
                    spacing={2}
                  >
                    <Box sx={{ flex: 1, minWidth: 220 }}>
                      <Stack direction="row" alignItems="center" spacing={1} mb={1}>
                        <Typography variant="h6" component="h2">
                          Työkokonaisuus {workflowIndex + 1}
                        </Typography>
                        <Chip
                          label={`${workflow.length} ${workflow.length === 1 ? "työ" : "työtä"}`}
                          size="small"
                        />
                      </Stack>
                      <Typography variant="body2" color="text.secondary" mb={1.5}>
                        {formatDateTime(firstJob.job_start)} — {formatDateTime(lastJob.job_end)}
                      </Typography>

                      <Stack spacing={0.75}>
                        {workflow.map((job, jobIndex) => (
                          <Stack
                            key={job.job_id}
                            direction={{ xs: "column", sm: "row" }}
                            spacing={1}
                          >
                            <Typography variant="body2" fontWeight={600}>
                              {jobIndex + 1}. Työ #{job.job_id}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {formatDateTime(job.job_start)} — {formatDateTime(job.job_end)}
                              {" · "}{job.x_coord}, {job.y_coord}
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </Box>

                    <Stack spacing={1} sx={{ width: { xs: "100%", md: 260 } }}>
                      <FormControl size="small" fullWidth>
                        <InputLabel id={`workflow-${workflowIndex}-employee-label`}>
                          Työntekijä
                        </InputLabel>
                        <Select
                          labelId={`workflow-${workflowIndex}-employee-label`}
                          label="Työntekijä"
                          value={selectedEmployeeId}
                          onChange={(event) =>
                            setSelectedEmployees((current) => ({
                              ...current,
                              [workflowIndex]: event.target.value,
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
                        disabled={!selectedEmployeeId || assignmentMutation.isPending}
                        onClick={() => handleAssignWorkflow(workflowIndex, workflow)}
                      >
                        {assignmentMutation.isPending ? (
                          <CircularProgress size={22} color="inherit" />
                        ) : (
                          "Sijoita kokonaisuuteen"
                        )}
                      </Button>
                      {hasAssignedEmployee && (
                        <Button
                          variant="outlined"
                          color="error"
                          disabled={assignmentMutation.isPending}
                          onClick={() => handleUnassignWorkflow(workflow)}
                        >
                          Poista työntekijät
                        </Button>
                      )}
                    </Stack>
                  </Stack>
                </Box>
              )
            })}

            {workflows.length === 0 && (
              <Alert severity="info">Odottavia siivoustöitä ei löytynyt.</Alert>
            )}
          </Stack>
        )}
      </Container>
    </Box>
  )
}

export default Workflows
