import api from "../axiosconfig";

export const buscarPorAno = async (ano) => {
  try {
    const result = await api.get(`catalogue/buscar/${ano}`);

  console.log(result, 'result')
    return result.data.jogos;
  } catch (e) {
    console.error(e.message);
    throw e;
  }
}