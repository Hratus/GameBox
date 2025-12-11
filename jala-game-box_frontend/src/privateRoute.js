import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { Authcontext } from "./context/auth";

export const PrivateRoute = ({ children }) => {
  const { token, loading } = useContext(Authcontext);

  if (loading) {
    return <div>Carregando...</div>; 
  }

  return token ? children : <Navigate to="/" />;
};
