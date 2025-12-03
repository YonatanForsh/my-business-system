import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStoreDispatch, useStoreSelector } from "../../redux/store";
import { fetchLogin } from "../../redux/fetchs/userFetch";

export default function Login() {
  const [name, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const user = useStoreSelector((state) => state.user.user);
  const navigate = useNavigate();
  const dispatch = useStoreDispatch();

  useEffect(() => {
    if (user != null) {
      navigate("/home");
    }
  }, [user, navigate]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(fetchLogin({ name, password }));
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="username">שם משתמש:</label>
        <input type="text" id="username" name="username" onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="password">סיסמה:</label>
        <input type="password" id="password" name="password" onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button type="submit" className="formBtn">כניסה</button>
    </form>    
  );
}
