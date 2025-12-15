import api from "../axiosconfig";

export const enviarAvaliacao = async (
  userId,
  gameId,
  score,
  comment,
  isRecommended,
  token
) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  try {
    const payload = {
      gameId: gameId,
      score: score,
      comment: comment,
    };

    const result = await api.post(`assessments/`, payload, config);

    return result.data;
  } catch (e) {
    console.error(
      "Erro ao avaliar jogo:",
      e.response ? e.response.data : e.message
    );

    throw e;
  }
};
