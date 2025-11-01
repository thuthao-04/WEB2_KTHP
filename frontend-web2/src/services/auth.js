import API from "./api";

export const register = (data) => API.post("/auth/register", data);


export const login = async ({ email, password }) => {
  const res = await API.post("/auth/login", { email, password });

  
  if (res.data && res.data.token) {
    return {
      token: res.data.token,
      user: res.data.user || parseJwt(res.data.token), 
    };
  } else {
    throw new Error("Đăng nhập thất bại");
  }
};

function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Decode JWT lỗi:", e);
    return {};
  }
}

