import api from "../axiosconfig";

export const buscarJogoId = async (id) => {
  try {
    const result = await api.get(`game/${id}`);

    console.log(result);
    return result.data;
  } catch (e) {
    console.error(e.message);
    throw e;
  }
};
