import { jwtDecode } from "jwt-decode";

export const getUserIdFromToken = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    console.log("Decoded token:", decoded);
    return decoded.id || decoded.userId || null;
  } catch (err) {
    console.error("Token decode error:", err);
    return null;
  }
};
