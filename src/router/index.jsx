// Import function to create browser-based router
import { createBrowserRouter } from "react-router-dom"; 
// Import page components
import HomeLayout from "@/pages/HomeLayout";
import DashBoardPage from "@/pages/DashboardPage";
import {SignInPage, SignUpPage} from "@/pages/AuthPages";


// Create and configure application routes
const router = createBrowserRouter([
  {
    path: "/", // Root URL path (e.g., https://example.com/)
    element: <HomeLayout /> // Component to render at root path
  },
  {
    path: "/dashboard",
    element: <DashBoardPage />
  },
  {
    path: "/signin",
    element: <SignInPage />
  },
  {
    path: "/signup",
    element: <SignUpPage />
  },
])

export default router