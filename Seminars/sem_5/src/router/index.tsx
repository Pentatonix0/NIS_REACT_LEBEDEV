import { createBrowserRouter, Navigate } from "react-router-dom";
import Layout from "../components/Layout";
import UserDetailsPage from "../pages/UserDetailsPage";
import UserDetailsPlaceholder from "../pages/UserDetailsPlaceholder";
import UsersPage from "../pages/UsersPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Navigate to="/users" replace />
      },
      {
        path: "users",
        element: <UsersPage />,
        children: [
          {
            index: true,
            element: <UserDetailsPlaceholder />
          },
          {
            path: ":userId",
            element: <UserDetailsPage />
          }
        ]
      }
    ]
  }
]);
