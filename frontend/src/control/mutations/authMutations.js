import { useNavigate } from "react-router-dom"
import { useContext } from "react"
import { useMutation } from "@tanstack/react-query"

import { authContext } from "../wrappers/AuthContextWrapper"
import login from "../../model/API/auth/login"

export const useLoginMutation = (setErrorText) => {

    const { internalLogin } = useContext(authContext).contextValue
    const nav = useNavigate()

    return useMutation({
        mutationFn: login,
        onSuccess: (response) => {
                internalLogin({ ...response })
                nav('/')
        },
        onError: (error) => {
            setErrorText(error.message)
        }

    })
}