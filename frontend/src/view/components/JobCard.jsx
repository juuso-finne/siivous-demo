import {
  Alert,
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
    timeStyle: "short",
  }).format(new Date(value))

const statusLabels = {
  pending: "odottaa",
  complete: "valmis",
  cancelled: "peruttu",
}

const JobCard = ({
  job,
  employees,
  selectedEmployees,
  conflicts = [],
  assignmentMutation,
  onEmployeeChange,
  onAssign,
  onUnassign,
}) => {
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
              Työ #{job.job_id}
            </Typography>
            <Chip
              label={statusLabels[job.job_status] ?? job.job_status}
              size="small"
              color={job.job_status === "complete" ? "success" : "default"}
            />
          </Stack>
          <Typography variant="body2" color="text.secondary">
            {formatDateTime(job.job_start)} — {formatDateTime(job.job_end)}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Sijainti: {job.x_coord}, {job.y_coord}
            </Typography>
            {assignedEmployee ? (
                <Typography variant="body2" sx={{ mt: 0.5 }}>
                Työntekijä: {assignedEmployee.employee_name}
                </Typography>
            ):
            (<Typography variant="body2" sx={{ mt: 0.5 }} color="warning">
                Ei työntekijää
            </Typography>)}



            {conflicts.filter(({isOverlapping}) => !isOverlapping).length > 0 && (
              <Alert severity="warning" sx={{ mt: 1 }}>
                Työntekijällä ei ole riittävästi siirtymäaikaa.
                {conflicts.map(({ otherJob, travelDistance }) => (
                  <Typography key={otherJob.job_id} variant="body2" component="div">
                    Työ #{otherJob.job_id} — siirtymä {Math.ceil(travelDistance)} min.
                  </Typography>
                ))}
              </Alert>
            )}

            {conflicts.filter(({isOverlapping}) => isOverlapping).length > 0 && (
              <Alert severity="warning" sx={{ mt: 1 }}>
                Työntekijällä on päällekkäisiä vuoroja:
                {conflicts.map(({ otherJob}) => (
                  <Typography key={otherJob.job_id} variant="body2" component="div">
                    Työ #{otherJob.job_id}
                  </Typography>
                ))}
              </Alert>
            )}

        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          sx={{ width: { xs: "100%", md: "auto" } }}
        >
          <FormControl size="small" sx={{ minWidth: { xs: "100%", sm: 220 } }}>
            <InputLabel id={`employee-${job.job_id}-label`}>
              Työntekijä
            </InputLabel>
            <Select
              labelId={`employee-${job.job_id}-label`}
              label="Työntekijä"
              value={selectedEmployee}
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
            disabled={!selectedEmployee || isSaving}
            onClick={onAssign}
            sx={{ minWidth: 100 }}
          >
            {isSaving ? <CircularProgress size={22} color="inherit" /> : "Sijoita"}
          </Button>
          {assignedEmployee && (
            <Button
              variant="outlined"
              color="error"
              disabled={isSaving}
              onClick={onUnassign}
              sx={{ minWidth: 170 }}
            >
              {isSaving ? <CircularProgress size={22} /> : "Poista työntekijä"}
            </Button>
          )}
        </Stack>
      </Stack>
    </Box>
  )
}

export default JobCard
