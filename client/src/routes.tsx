import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Customers from "./components/pages/Customers";
import Documents from "./components/pages/Documents";
import HomePage from "./components/pages/HomePage";
import Percurment from "./components/pages/Percurment";
import Providers from "./components/pages/Providers";
import Settings from "./components/pages/Settings";
import Shortages from "./components/pages/Shortages";
import Stock from "./components/pages/Stock";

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
