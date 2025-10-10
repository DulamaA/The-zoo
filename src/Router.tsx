import { createBrowserRouter, Outlet } from "react-router-dom";
import Layout from "./components/Layout";
import ErrorElement from "./components/ErrorElement";
import HomePage from "./pages/HomePage";
import AnimalsPage from "./pages/AnimalsPage";
import AnimalDetailPage from "./pages/AnimalDetailPage";
import { AnimalsProvider } from "./contexts/AnimalsContext";

// eslint-disable-next-line react-refresh/only-export-components
function AnimalsLayout() {
  return (
    <AnimalsProvider>
      <Outlet />
    </AnimalsProvider>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorElement />,
    children: [
      { index: true, element: <HomePage /> },

      {
        element: <AnimalsLayout />,
        errorElement: <ErrorElement />,
        children: [
          { path: "animals", element: <AnimalsPage /> },
          { path: "animals/:id", element: <AnimalDetailPage /> },
        ],
      },
    ],
  },
  ]);

  export const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
  });

