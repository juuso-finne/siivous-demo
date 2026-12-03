import { useCallback, useState } from "react"
import LoginForm from "../components/LoginForm"
import { Stack, Typography, CircularProgress} from '@mui/material';
import { useLoginMutation } from "../../control/mutations/authMutations";
import ErrorText from "../components/ErrorText";

export default function Login() {

    const [errorText, setErrorText] = useState("");
    const loginMutation = useLoginMutation(setErrorText)

    const submitHandler = useCallback((e, data)=>{
        e.preventDefault()
        loginMutation.mutate(data)
    },[loginMutation])

    return (
        <Stack alignItems="center" container spacing={2}>
            <Typography variant='h2' component="h1" data-test='auth-page-header'>Kirjaudu sisään</Typography>
            <LoginForm submitHandler={submitHandler} disabled={loginMutation.isLoading}/>
            <ErrorText errorText= {errorText} data-test='auth-error-text' />
            <CircularProgress style={{ visibility: loginMutation.isLoading ? 'block' : 'hidden' }} />
        </Stack>
  )
}
