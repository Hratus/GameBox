import { createContext, useEffect, useState } from "react";
import { capturaLogin } from "../services/capturarlogin";
import { useNavigate } from "react-router-dom";

export const Authcontext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    
    const checkTokenExpiration = () => {
      if (token && isTokenExpired(token)) {
        logout();
      } 
    };

    
    document.addEventListener("click", checkTokenExpiration);
    document.addEventListener("keydown", checkTokenExpiration);
    document.addEventListener("mousemove", checkTokenExpiration);

    
    return () => {
      document.removeEventListener("click", checkTokenExpiration);
      document.removeEventListener("keydown", checkTokenExpiration);
      document.removeEventListener("mousemove", checkTokenExpiration);
    };
  }, [token]); 

  useEffect(() => {
    const loadingStoredData = async () => {
      const storageToken = localStorage.getItem("token");

      if (storageToken && !isTokenExpired(storageToken)) {
        setToken(storageToken);
      } else {
        logout(); 
      }

      setLoading(false);
    };
    loadingStoredData();
  }, []); 

  const signIn = async (username, senha) => {
    const response = await capturaLogin(username, senha);

    if (response.data.error) {
      alert(response.data.error);
    } else {
      setToken(response.data.token);
      localStorage.setItem("token", response.data.token);
      navigate("/");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/"); 
  };

  const isTokenExpired = (token) => {
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      const now = Math.floor(Date.now() / 1000);
      return payload.exp < now; 
    } catch (e) {
      return true; 
    }
  };

  return (
    <Authcontext.Provider
      value={{
        token,
        signIn,
        loading,
        logout,
      }}
    >
      {children}
    </Authcontext.Provider>
  );
};
