import API from "./api";

export const getUsers = async () => {
  const res = await API.get("/api/users");
  return res.data;
};

export const getUserById = async (id) => {
  const res = await API.get(`/api/users/${id}`);
  return res.data;
};

export const createUser = async (user) => {
  const res = await API.post("/api/users", user);
  return res.data;
};

export const updateUser = async (id, user) => {
  const res = await API.put(`/api/users/${id}`, user);
  return res.data;
};

export const deleteUser = async (id) => {
  const res = await API.delete(`/api/users/${id}`);
  return res.data;
};
