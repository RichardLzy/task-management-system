// Import function to create browser-based router
import { createBrowserRouter } from "react-router-dom"; 
// Import page components
import Layout from "@/pages/Layout";
import Login from "@/pages/login";
import Home from "@/pages/Home";

// Create and configure application routes
const router = createBrowserRouter([
  {
    path: "/", // Root URL path (e.g., https://example.com/)
    element: <Home /> // Component to render at root path
  },
  {
    path: "/home",
    element: <Home />
  },
  {
    path: "/login",
    element: <Login />
  },
])

export default router