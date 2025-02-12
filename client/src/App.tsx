import { Outlet, useNavigate } from "react-router-dom";
import SideBar from "./components/universal/SideBar";
import { useEffect } from "react";
import { useAppSelector } from "./redux/store";

export default function App() {
  const user = useAppSelector((state) => state.user.user);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (user == null) {
      navigate("/login")
    }
  })

  return (
    <div className="app">
      <Outlet />
      <SideBar />
    </div>
  )
}
