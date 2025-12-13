import { createContext, useEffect, useState } from "react";
import { capturaLogin } from "../services/capturarlogin";
import { useNavigate } from "react-router-dom";

export const Authcontext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [resposta, setResposta] = useState(null); 
  const [user, setUser] = useState(null)
  const navigate = useNavigate();

 
  const isTokenExpired = (t) => {
    try {
      const payload = JSON.parse(atob(t.split(".")[1]));
      const now = Math.floor(Date.now() / 1000);
      return payload.exp < now;
    } catch (e) {
      return true;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user_data");
    setToken(null);
    setResposta(null); 
    navigate("/");
  };

  
  useEffect(() => {
    const loadingStoredData = () => {
      const storageToken = localStorage.getItem("token");
      const storedUserData = localStorage.getItem("user_data"); 
      setUser(storedUserData)

      if (storageToken && !isTokenExpired(storageToken)) {
        setToken(storageToken);
        if (storedUserData) {
          try {
            console.log(storedUserData)
            
            setResposta(JSON.parse(storedUserData)); 
          } catch (e) {
            console.error("Erro ao parsear user_data:", e);
            logout();
          }
        }
      } else {
        logout();
      }

      setLoading(false);
    };
    loadingStoredData();
  }, []);

  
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

 

  const signIn = async (username, senha) => {
    try {
      const response = await capturaLogin(username, senha);

      if (response.data.error) {
        throw new Error(response.data.error.message || "Credenciais inválidas.");
      } else {
       
        const user = response.data.user;
        const jwtToken = response.data.token;
        console.log(user, 'aqui e o user')
        const safeUserData = {
          id: user.id,
          username: user.username,
          discord: user.discord,
        };

        setUser(safeUserData)
        localStorage.setItem("user_data", JSON.stringify(safeUserData));
        console.log(safeUserData, 'nosso user')
        setResposta(safeUserData); 
        setToken(jwtToken);
        localStorage.setItem("token", jwtToken);
        
        return true;
      }
    } catch (error) {
       console.error("Erro no AuthContext.signIn:", error);
        
        let errorMessage = "Erro de conexão ou credenciais inválidas.";
        
        if (error.message && error.message !== "Credenciais inválidas.") {
            errorMessage = error.message;
        }

        throw new Error(errorMessage); 
    }
  };

  return (
    <Authcontext.Provider
      value={{
        token,
        signIn,
        resposta, 
        loading,
        user,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {loading ? <p></p> : children}
    </Authcontext.Provider>
  );
};