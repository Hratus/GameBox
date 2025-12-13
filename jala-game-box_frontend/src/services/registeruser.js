import api from "../axiosconfig";
export const registerUser = async (
  username,
  password,
  firstName,
  lastName,
  email,
  discord
) => {
  console.log("chamou");

  try {
    console.log("Tentando registrar com:", { username, password });
    const result = await api.post("user", {
      username,
      password,
      firstName,
      lastName,
      email,
      discord,
    });

    console.log("Registro bem-sucedido:", result);
    return result;
  } catch (e) {
    console.error("Erro no serviço de registro:", e.message);
    throw e;
  }
};
