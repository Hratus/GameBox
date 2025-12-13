import api from "../axiosconfig";

export const bsucaravaliacoes = async (gameId) => {
  try {
    const result = await api.get(`assessments/${gameId}`);

    console.log(result);
    return result.data;
  } catch (e) {
    console.error(e.message);
    throw e;
  }
};
