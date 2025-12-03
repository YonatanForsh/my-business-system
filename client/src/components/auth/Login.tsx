import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../redux/store";

export default function Login() {
  const user = useAppSelector((state) => state.user.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (user != null) {
      navigate("/home");
    }
  });

  return (
      <form className="form">
        <div className="form-group">
          <label htmlFor="username">שם משתמש:</label>
          <input type="text" id="username" name="username" />
        </div>
        <div className="form-group">
          <label htmlFor="password">סיסמה:</label>
          <input type="password" id="password" name="password" />
        </div>
        <button type="submit" className="formBtn">כניסה</button>
      </form>    
  );
}
