import { createBrowserRouter } from "react-router-dom"

import Home from "../view/pages/Home"
import Login from "../view/pages/Login"
import ProtectedRoute from "./ProtectedRoute"

const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Home />
      }
    ]
  },
  {
    path: "/login",
    element: <Login />
  }
])

export default router