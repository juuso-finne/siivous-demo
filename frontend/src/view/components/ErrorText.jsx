import { Typography } from "@mui/material";

const ErrorText = ({errorText}) => {
    return(
        <Typography
            color="#FF0000"
            visibility={errorText.length === 0 ? "hidden" : "block"}
            variant='subtitle1'
        >
            {errorText}
        </Typography>
)}

export default ErrorText