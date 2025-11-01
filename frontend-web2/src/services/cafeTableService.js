import API from "./api";

export const getCafeTables = async () => {
  const res = await API.get("/api/tables");
  return res.data; 
};

export const getCafeTableById = async (id) => {
  const res = await API.get(`/api/tables/${id}`);
  return res.data;
};

export const createCafeTable = async (table) => {
  const res = await API.post("/api/tables", table);
  return res.data;
};

export const updateCafeTable = async (table) => {
  return await API.put(`/api/tables/${table.id}`, table); 
};

export const deleteCafeTable = async (id) => {
  const res = await API.delete(`/api/tables/${id}`);
  return res.data;
};

