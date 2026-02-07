import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null);

   useEffect(() => {
    const stored = localStorage.getIem("user");
    if (stored) setUser(JSON.parse(stored));
   }, []);

   const login = ({ token, user }) => {
       localStorage.setItem("token", token);
       localStorage.setItem("user", JSON.stringify(user));
       setUser(user);
   };

   const logout = () => {
       localStorage.clear();
       setUser(null);
   };

   return (
       <AuthContext.Provider value={{ user, login, logout }}>
           {children}
       </AuthContext.Provider>
   );
};