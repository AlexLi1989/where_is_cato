import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import StagePage from "./pages/StagePage";
import ErrorPage from "./pages/ErrorPage";
import HighScorePage from "./pages/HighScorePage";

const defaultRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: "/stage/:stageId", element: <StagePage /> },
          { path: "/high-score/:stageId", element: <HighScorePage /> },
          { path: "*", element: <ErrorPage /> },
        ],
      },
    ],
  },
]);
export default function App({ router = defaultRouter }) {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}
