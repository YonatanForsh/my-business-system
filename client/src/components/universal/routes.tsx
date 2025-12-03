import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Login from "../auth/Login";
import Register from "../auth/Register";
import Customers from "../routes/Customers";
import Documents from "../routes/Documents";
import HomePage from "../routes/HomePage";
import Percurment from "../routes/Percurment";
import Providers from "../routes/Providers";
import Settings from "../routes/Settings";
import Shortages from "../routes/Shortages";
import Stock from "../routes/Stock";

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
