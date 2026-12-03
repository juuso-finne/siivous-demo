import { Button, Grid, TextField } from '@mui/material';
import { useRef } from 'react';

const LoginForm = ({submitHandler, disabled}) => {

    const username = useRef(null)
    const password = useRef(null)

    return (
        <form>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <TextField
                        required
                        label="Käyttäjätunnus"
                        type="text"
                        fullWidth
                        inputRef={username}
                    />
                </Grid>

                <Grid item xs={12}>
                    <TextField
                        required
                        label="Salasana"
                        type="password"
                        fullWidth
                        inputRef={password}
                    />
                </Grid>

                <Grid item xs={12}>
                    <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={disabled}
                    onClick={(e) => submitHandler(e, {username: username.current.value, password: password.current.value})}
                    >
                        Kirjaudu sisään
                    </Button>
                </Grid>
            </Grid>
        </form>
    )
}

export default LoginForm