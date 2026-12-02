import { createBrowserRouter } from "react-router-dom"

import Home from "../view/pages/Home"
import Login from "../view/pages/Login";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>
  },
  {
    path: "/login",
    element: <Login/>
  },
])

export default router;