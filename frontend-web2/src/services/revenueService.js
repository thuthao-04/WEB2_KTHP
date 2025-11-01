import API from "./api";

//  Lấy thống kê doanh thu hằng ngày
export const getDailyRevenue = async () => {
  const res = await API.get("/api/statistics/daily");
  return res.data;
};
