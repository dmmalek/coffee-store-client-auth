import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AddCoffe from "./component/AddCoffe.jsx";
import UpdateCffe from "./component/UpdateCffe.jsx";
import LogIn from "./component/LogIn.jsx";
import SignUp from "./component/SignUp.jsx";
import Users from "./component/Users.jsx";
import AuthProvider from "./provider/AuthProvider.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    loader: () => fetch("http://localhost:5000/coffe"),
  },
  {
    path: "/addCoffe",
    element: <AddCoffe />,
  },
  {
    path: "/updateCoffe/:id",
    element: <UpdateCffe />,
    loader: ({ params }) => fetch(`http://localhost:5000/coffe/${params.id}`),
  },
  {
    path: "/login",
    element: <LogIn />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/user",
    element: <Users />,
    loader: () => fetch("http://localhost:5000/user"),
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
