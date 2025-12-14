import api from "../axiosconfig";

export const buscarPorNome = async (nome) => {
  try {
    const result = await api.get(`game/search/${nome}`);

  
    return result.data;
  } catch (e) {
    console.error(e.message);
    throw e;
  }
}