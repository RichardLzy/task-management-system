// Import function to create browser-based router
import { createBrowserRouter } from "react-router-dom"; 
// Import page components
import {SignInPage, SignUpPage} from "@/pages/AuthPages";
import HomeLayout from "@/pages/HomeLayout";
import DashBoardPage from "@/pages/DashboardPage";
import ProjectsPage from "@/pages/ProjectsPage";
import MyTaskPage from "@/pages/MyTaskPage";
import EventsPage from "@/pages/EventsPage";
import InboxPage from "@/pages/InboxPage";
import SettingsPage from "@/pages/SettingsPage";
import AddEventPage from "@/pages/AddEventPage/AddEventPage.jsx";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage.jsx";
import ProjectFormPage from "@/pages/ProjectFormPage/ProjectFormPage.jsx";
import ViewProjectsPage from "@/pages/ViewProjectsPage/ViewProjectsPage.jsx";
import ViewEventPage from "@/pages/ViewEventPage/ViewEventPage.jsx";
import EditProjectPage from "@/pages/EditProjectPage/EditProjectPage.jsx"; 


// Create and configure application routes
const appRouter = createBrowserRouter([
  {
    path: "/", // Root URL path (e.g., https://example.com/)
    element: <HomeLayout />, // Component to render at root path
    children:[
      {
        path:'dashboard',
        element: <DashBoardPage />
      },
      {
        path:'projects',
        element: <ProjectsPage />
      },
        {
            path:'projects/form',
            element: <ProjectFormPage />,
        },
        {
            path:'projects/view/:id',
            element: <ViewProjectsPage />,
        },
        {
            path:'projects/edit/:id',
            element: <EditProjectPage />,
        },
      {
        path:'mytask',
        element: <MyTaskPage />
      },
      {
        path:'events',
        element: <EventsPage />,
      },
        {
            path:'events/add',
            element: <AddEventPage />,
        },
        {
            path:'events/view/:id',
            element: <ViewEventPage />,
        },
      {
        path:'inbox',
        element: <InboxPage />
      },
      {
        path:'settings',
        element: <SettingsPage />
      },
    ]
  },
  {
    path: "/dashboardold",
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
    {
        path: "*",
        element: <NotFoundPage />
    },
])

export default appRouter