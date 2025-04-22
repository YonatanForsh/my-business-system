import { Outlet, useNavigate } from "react-router-dom";
import SideBar from "./components/universal/SideBar";
import { useEffect } from "react";
import { useStoreSelector } from "./redux/store";

export default function App() {
  const user = useStoreSelector((state) => state.user.user);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (user == null) {
      navigate("/login")
    }
  })

  return (
    <div className="app">
      <h1 className="title">!שלום, {user?.businessName}</h1>
      <div className="mainDiv">
        <div className="content">
          <Outlet />
        </div>
        <SideBar />
      </div>
    </div>
  )
}
