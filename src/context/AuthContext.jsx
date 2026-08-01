import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const register = (userData) => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    users.push(userData);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    return true;
  };

  const login = (email, password) => {
    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      (u) =>
        u.email === email &&
        u.password === password
    );

    if (foundUser) {
      localStorage.setItem(
        "currentUser",
        JSON.stringify(foundUser)
      );

      setUser(foundUser);
      return true;
    }

    return false;
  };

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  useEffect(() => {
  const users =
    JSON.parse(localStorage.getItem("users")) || [];

  const adminExists = users.find(
    (u) => u.email === "admin@gmail.com"
  );

  if (!adminExists) {
    users.push({
      id: 1,
      name: "Admin",
      email: "admin@gmail.com",
      password: "admin123",
      role: "admin",
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );
  }
}, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};