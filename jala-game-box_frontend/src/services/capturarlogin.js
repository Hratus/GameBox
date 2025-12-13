import api from "../axiosconfig";

export const capturaLogin = async (username, password) => {
  console.log("chamou");

  try {
    console.log("Tentando logar com:", { username, password });
    const result = await api.post("auth/login", { username, password });

    console.log(result);
    return result;
  } catch (e) {
    console.error(e.message);
    throw e;
  }
};
