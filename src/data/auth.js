import jwt_decode from "jwt-decode";

export const getUserFromToken = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwt_decode(token);
    console.log(decoded);
    return decoded; // { name, email, ... }
  } catch (error) {
    console.error("Invalid token", error);
    return null;
  }
};
