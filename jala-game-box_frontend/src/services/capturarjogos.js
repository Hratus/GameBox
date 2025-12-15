import api from "../axiosconfig";

export const capturaJogos = async () => {
  try {
    const result = await api.get("game");

    console.log(result);
    return result.data;
  } catch (e) {
    console.error(e.message);
    throw e;
  }
}






