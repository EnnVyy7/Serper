import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
// import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { HomePage } from "./pages/homepage";
import { Error404 } from "./pages/404";
import { LoginPage } from "./pages/index";
import { RegisterPage } from "./pages/register";
import { MyProfile } from "./pages/my-profile";
import UserProfile from "./pages/user-profile";
import { CreatePost } from "./pages/create-new-post";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <Error404 />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/myprofile",
    element: <MyProfile />,
  },
  {
    path: "/userprofile/:username",
    element: <UserProfile />,
  },
  {
    path: "/createpost",
    element: <CreatePost />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
