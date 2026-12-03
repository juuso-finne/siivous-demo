import { createBrowserRouter } from "react-router-dom"

import Home from "../view/pages/Home"
import JobAssignments from "../view/pages/JobAssignments"
import Employees from "../view/pages/Employees"
import Workflows from "../view/pages/Workflows"
import Login from "../view/pages/Login"
import ProtectedRoute from "./ProtectedRoute"

const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/jobs",
        element: <JobAssignments />
      },
      {
        path: "/workflows",
        element: <Workflows />
      },
      {
        path: "/employees",
        element: <Employees />
      }
    ]
  },
  {
    path: "/login",
    element: <Login />
  }
])

export default router