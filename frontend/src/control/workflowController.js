export const getWorkflowTravelDistance = (fromJob, toJob) => {
  const xDistance = Number(toJob.x_coord) - Number(fromJob.x_coord)
  const yDistance = Number(toJob.y_coord) - Number(fromJob.y_coord)

  if (!Number.isFinite(xDistance) || !Number.isFinite(yDistance)) return Infinity
  return Math.hypot(xDistance, yDistance)
}

export const isJobReachableFrom = (fromJob, toJob) => {
  const fromEnd = new Date(fromJob.job_end).getTime()
  const toStart = new Date(toJob.job_start).getTime()

  if (!Number.isFinite(fromEnd) || !Number.isFinite(toStart)) return false

  const availableMinutes = (toStart - fromEnd) / 60000
  const travelDistance = getWorkflowTravelDistance(fromJob, toJob)

  return availableMinutes >= 0 && availableMinutes >= travelDistance
}

export const buildWorkflows = (jobs = []) => {
  const remaining = jobs
    .filter((job) => job.job_status === "pending")
    .slice()
    .sort((first, second) => {
      const startDifference =
        new Date(first.job_start).getTime() - new Date(second.job_start).getTime()

      if (startDifference !== 0) return startDifference

      const endDifference =
        new Date(first.job_end).getTime() - new Date(second.job_end).getTime()

      if (endDifference !== 0) return endDifference
      return Number(first.job_id) - Number(second.job_id)
    })

  const workflows = []

  while (remaining.length > 0) {
    const workflow = []
    const firstJob = remaining.shift()
    workflow.push(firstJob)

    let currentJob = firstJob

    while (remaining.length > 0) {
      const nextIndex = remaining.findIndex((job) =>
        isJobReachableFrom(currentJob, job),
      )

      if (nextIndex === -1) break

      const [nextJob] = remaining.splice(nextIndex, 1)
      workflow.push(nextJob)
      currentJob = nextJob
    }

    workflows.push(workflow)
  }

  return workflows
}
