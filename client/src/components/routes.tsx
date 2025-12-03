import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Customers from "./pages/Customers";
import Documents from "./pages/Documents";
import HomePage from "./pages/HomePage";
import Percurment from "./pages/Percurment";
import Providers from "./pages/Providers";
import Settings from "./pages/Settings";
import Shortages from "./pages/Shortages";
import Stock from "./pages/Stock";

const routes = createBrowserRouter([
    {
      path: "/",
      element: <App />,
      children: [
        { path: "home", element: <HomePage /> },
        { path: "stock", element: <Stock /> },
        { path: "shortages", element: <Shortages /> },
        { path: "customers", element: <Customers /> },
        { path: "providers", element: <Providers /> },
        { path: "documents", element: <Documents /> },
        { path: "percurment", element: <Percurment /> },
        { path: "settings", element: <Settings /> },
      ],
    },
    { path: "/login", element: <Login /> },
    { path: "/register", element: <Register /> },
  ])

export default routes;
