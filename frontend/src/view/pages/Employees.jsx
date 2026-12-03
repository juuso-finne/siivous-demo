import { useContext } from "react"
import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"
import {
  Alert,
  Avatar,
  Box,
  Button,
  CircularProgress,
  Container,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material"

import { authContext } from "../../control/wrappers/AuthContextWrapper"
import getAllEmployees from "../../model/API/employees/getAllEmployees"

function Employees() {
  const { token } = useContext(authContext).contextValue.userData
  const navigate = useNavigate()

  const {
    data: employees,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["getAllEmployees"],
    queryFn: () => getAllEmployees(token),
  })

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
              Työntekijät
            </Typography>
            <Typography color="text.secondary">
              Työntekijälista
            </Typography>
          </Box>
          <Button variant="outlined" onClick={() => navigate("/")}>
            Päävalikko
          </Button>
        </Stack>

        {isError && (
          <Alert severity="error">Työntekijöitä ei voitu ladata.</Alert>
        )}

        {isLoading && (
          <Stack alignItems="center" py={6}>
            <CircularProgress />
          </Stack>
        )}

        {!isLoading && !isError && employees !== undefined && (
          <Box
            sx={{
              bgcolor: "background.paper",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
            }}
          >
            {employees.length > 0 ? (
              <List>
                {employees.map((employee) => (
                  <ListItem
                    key={employee.employee_id}
                    divider
                  >
                    <ListItemAvatar>
                      <Avatar>{employee.employee_name?.charAt(0) ?? "?"}</Avatar>
                    </ListItemAvatar>
                    <ListItemText primary={employee.employee_name} />
                  </ListItem>
                ))}
              </List>
            ) : (
              <Alert severity="info" sx={{ m: 2 }}>
                Työntekijöitä ei löytynyt.
              </Alert>
            )}
          </Box>
        )}
      </Container>
    </Box>
  )
}

export default Employees
