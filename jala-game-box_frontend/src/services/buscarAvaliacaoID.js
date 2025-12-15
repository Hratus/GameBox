import api from "../axiosconfig";

export const bsucaravaliacoesID = async (userId) => {
  try {
    const result = await api.get(`assessments/avaliacao/${userId}`);
    console.log(result.data, 'meus jogos avaliados')
    console.log(result);
    return result.data;
  } catch (e) {
    console.error(e.message);
    throw e;
  }
};
