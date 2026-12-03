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
import { buildWorkflows } from "../../control/workflowController"
import getAllJobs from "../../model/API/jobs/getAllJobs"
import getAllEmployees from "../../model/API/employees/getAllEmployees"
import WorkflowCard from "../components/WorkflowCard"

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

  const handleAssignWorkflow = async (workflowIndex, workflow, employeeId) => {
    const effectiveEmployeeId =
      employeeId ?? selectedEmployees[workflowIndex]
    if (!effectiveEmployeeId) return

    setBatchError("")
    try {
      await Promise.all(
        workflow.map((job) =>
          assignmentMutation.mutateAsync({
            jobId: job.job_id,
            employeeId: effectiveEmployeeId,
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

              return (
                <WorkflowCard
                  key={workflowIndex}
                  workflow={workflow}
                  workflowIndex={workflowIndex}
                  employees={employees}
                  selectedEmployeeId={selectedEmployeeId}
                  isAssigning={assignmentMutation.isPending}
                  onEmployeeChange={(employeeId) =>
                    setSelectedEmployees((current) => ({
                      ...current,
                      [workflowIndex]: employeeId,
                    }))
                  }
                  onAssign={() =>
                    handleAssignWorkflow(
                      workflowIndex,
                      workflow,
                      selectedEmployeeId,
                    )
                  }
                  onUnassign={() => handleUnassignWorkflow(workflow)}
                />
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
