import { useContext } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { authContext } from "../wrappers/AuthContextWrapper"
import assignEmployee from "../../model/API/jobs/assignEmployee"

export const useAssignEmployeeMutation = () => {
  const { token } = useContext(authContext).contextValue.userData
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (assignment) => assignEmployee({ token, ...assignment }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["getAllJobs"] })
    },
  })
}
