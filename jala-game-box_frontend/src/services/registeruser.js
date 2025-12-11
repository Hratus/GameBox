
import api from "../axiosconfig";
import { toast } from "react-toastify";


export const registerUser = async (username, password, firtName, lastName, email, discord ) => {
    console.log('chamou')
   if(!username || !password) {
        toast.error(`Preencha todos os campos.`);
        return
      }

  try {
    console.log('Tentando logar com:', { username, password })
    const result = await api.post("auth/register", { username, password, firtName, lastName, email, discord });

    toast.success(`Usuário registrado com sucesso!`);
    console.log(result)
    return result;
  } catch (e) {
    toast.error(`Erro ao registrar usuario por favor tente novamente.!`);

    console.error(e.message);
    throw e;
  }
};