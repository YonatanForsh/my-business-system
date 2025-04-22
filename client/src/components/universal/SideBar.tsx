import { useNavigate } from "react-router-dom";
import logo from '../../assets/logo.png';

export default function SideBar() {
  const pages = [
    { name: "עמוד הבית", path: "/home" },
    { name: "מלאי", path: "/stock" },
    { name: "לקוחות", path: "/customers" },
    { name: "ספקים", path: "/providers" },
    { name: "מסמכים", path: "/documents" },
    { name: "רכש", path: "/percurment" },
    { name: "חוסרים", path: "/shortages" },
    { name: "הגדרות", path: "/settings" },
  ];
  const navigate = useNavigate();
  return (
    <div className="sideBar">
      <img src={logo} alt="logo" className="logo" />
      {pages.map((page, index) => (
        <button
          className="sideBarBtn"
          key={index}
          onClick={() => navigate(page.path)}
        >
          {page.name}
        </button>
      ))}
    </div>
  );
}
