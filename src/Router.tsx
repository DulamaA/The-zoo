import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import ErrorElement from "./components/ErrorElement";
import HomePage from "./pages/HomePage";
import AnimalsPage from "./pages/AnimalsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorElement />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/animals",
        element: <AnimalsPage />,
      },
    ],
  },
]);
