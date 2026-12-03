import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import {
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Container,
  Stack,
  Typography,
} from "@mui/material"

import { authContext } from "../../control/wrappers/AuthContextWrapper"

function Home() {
  const navigate = useNavigate()
  const { internalLogout } = useContext(authContext).contextValue

  const handleLogout = () => {
    internalLogout()
    navigate("/login")
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fa", py: 4 }}>
      <Container maxWidth="md">
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "stretch", sm: "center" }}
          spacing={2}
          mb={4}
        >
          <Box>
            <Typography variant="h2" component="h1" fontWeight={700} >
              Siivous-demo
            </Typography>
            <Typography color="text.secondary">Valitse toiminto</Typography>
          </Box>
          <Button variant="outlined" onClick={handleLogout}>
            Kirjaudu ulos
          </Button>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 3,
          }}
        >
          <Card variant="outlined">
            <CardActionArea onClick={() => navigate("/jobs")} sx={{ height: "100%" }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" component="h2" gutterBottom>
                  Työt
                </Typography>
                <Typography color="text.secondary">
                  Sijoittele työntekijät yksittäisiin siivoustöihin.
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>

          <Card variant="outlined">
            <CardActionArea
              onClick={() => navigate("/workflows")}
              sx={{ height: "100%" }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" component="h2" gutterBottom>
                  Työkokonaisuudet
                </Typography>
                <Typography color="text.secondary">
                  Ketjuta työt siirtymäajan mukaan ja sijoita työntekijä kokonaisuuteen.
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>

          <Card variant="outlined">
            <CardActionArea
              onClick={() => navigate("/employees")}
              sx={{ height: "100%" }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" component="h2" gutterBottom>
                  Työntekijät
                </Typography>
                <Typography color="text.secondary">
                  Näytä työntekijälista.
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Box>
      </Container>
    </Box>
  )
}

export default Home
