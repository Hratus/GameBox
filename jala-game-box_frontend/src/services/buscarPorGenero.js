import api from "../axiosconfig";

export const buscarPorGenero = async (genero) => {
  try {
    console.log(genero)
    const result = await api.get('game/filtro', {
      params: {
        genero: genero
      }
    });
    console.log(result, 'resulta do genero')
    return result.data;
  } catch (e) {
    console.error("Erro ao buscar jogos por gênero:", e.message);
    throw e;
  }
}