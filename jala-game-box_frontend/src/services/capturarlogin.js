
import api from "../axiosconfig";
import { toast } from "react-toastify";


export const capturaLogin = async (username, password) => {
    console.log('chamou')
   if(!username || !password) {
        toast.error(`Preencha todos os campos.`);
        return
      }

  try {
    console.log('Tentando logar com:', { username, password })
    const result = await api.post("auth/login", { username, password });

    toast.success(`Login realizado com sucesso!`);
    console.log(result)
    return result;
  } catch (e) {
    toast.error(`Usuário ou password inválidos.!`);

    console.error(e.message);
    throw e;
  }
};