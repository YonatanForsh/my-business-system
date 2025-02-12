import React from "react";

export default function Register() {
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

      <div className="form-group">
        <label htmlFor="phone">פלאפון:</label>
        <input type="phone" id="phone" name="phone" />
      </div>

      <div className="form-group">
        <label htmlFor="email">כתובת מייל:</label>
        <input type="email" id="email" name="email" />
      </div>

      <div className="form-group">
        <label htmlFor="logo">תמונת לוגו:</label>
        <input type="logo" id="logo" name="logo" />
      </div>

      <div className="form-group">
        <label htmlFor="isAdmin">הרשאות מנהל</label>
        <label className="switch">
          <input type="checkbox" id="isAdmin" className="toggle-input" name="isAdmin"/>
          <span className="slider round"></span>
        </label>
      </div>

      <button type="submit" className="formBtn">
        הרשמה
      </button>
    </form>
  );
}
