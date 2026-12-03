export const getEmployeeId = (value) => {
  if (value === "" || value === null || value === undefined) return null
  return Number(value)
}

export const getJobConflicts = ({
  job,
  employeeId,
  jobs,
  selectedEmployees,
}) => {
  const selectedEmployeeId = getEmployeeId(employeeId)

  if (selectedEmployeeId === null) return []

  return jobs
    .filter((otherJob) => {
      if (otherJob.job_id === job.job_id) return false
      if (otherJob.job_status === "cancelled" || otherJob.job_status === "complete") return false

      const effectiveEmployeeId = getEmployeeId(
        selectedEmployees[otherJob.job_id] ?? otherJob.assigned_employee,
      )

      return effectiveEmployeeId === selectedEmployeeId
    })
    .map((otherJob) => {
      const firstJob =
        new Date(job.job_start) <= new Date(otherJob.job_start)
          ? job
          : otherJob
      const laterJob = firstJob === job ? otherJob : job

      const travelDistance = Math.hypot(
        laterJob.x_coord - firstJob.x_coord,
        laterJob.y_coord - firstJob.y_coord,
      )

      const isOverlapping = new Date(laterJob.job_start) < new Date (firstJob.job_end)

      const availableMinutes =
        (new Date(laterJob.job_start).getTime() -
          new Date(firstJob.job_end).getTime()) /
        60000

      return {
        isOverlapping,
        otherJob,
        travelDistance,
        availableMinutes,
        isConflict: availableMinutes < travelDistance,
      }
    })
    .filter(({ isConflict }) => isConflict)
}
