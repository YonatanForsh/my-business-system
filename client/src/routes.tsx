import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Customers from "./components/routes/Customers";
import Documents from "./components/routes/Documents";
import HomePage from "./components/routes/HomePage";
import Percurment from "./components/routes/Percurment";
import Providers from "./components/routes/Providers";
import Settings from "./components/routes/Settings";
import Shortages from "./components/routes/Shortages";
import Stock from "./components/routes/Stock";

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
]);

export default routes;
