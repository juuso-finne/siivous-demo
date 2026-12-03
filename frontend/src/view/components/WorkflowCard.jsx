import {
  Box,
  Button,
  Chip,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material"

const formatDateTime = (value) =>
  new Intl.DateTimeFormat("fi-FI", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value))

const WorkflowCard = ({
  workflow,
  workflowIndex,
  employees,
  selectedEmployeeId,
  isAssigning,
  onEmployeeChange,
  onAssign,
  onUnassign,
}) => {
  const firstJob = workflow[0]
  const lastJob = workflow[workflow.length - 1]
  const hasAssignedEmployee = workflow.some(
    (job) => job.assigned_employee !== null,
  )

  return (
    <Box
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
                  , sijainti [{job.x_coord}, {job.y_coord}]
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
              onChange={(event) => onEmployeeChange(event.target.value)}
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
            disabled={!selectedEmployeeId || isAssigning}
            onClick={onAssign}
          >
            {isAssigning ? (
              <CircularProgress size={22} color="inherit" />
            ) : (
              "Sijoita kokonaisuuteen"
            )}
          </Button>
          {hasAssignedEmployee && (
            <Button
              variant="outlined"
              color="error"
              disabled={isAssigning}
              onClick={onUnassign}
            >
              Poista työntekijät
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  )
}

export default WorkflowCard
