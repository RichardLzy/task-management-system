// Import function to create browser-based router
import { createBrowserRouter } from "react-router-dom"; 
// Import page components
import DashBoardPage from "@/pages/DashboardPage";
import SignInPage from "@/pages/SignInPage.jsx";
import SignUpPage from "@/pages/SignUpPage.jsx";


// Create and configure application routes
const router = createBrowserRouter([
  {
    path: "/", // Root URL path (e.g., https://example.com/)
    element: <DashBoardPage /> // Component to render at root path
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