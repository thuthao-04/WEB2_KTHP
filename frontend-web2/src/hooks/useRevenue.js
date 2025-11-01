import { useEffect, useState } from "react";
import { getDailyRevenue } from "../services/revenueService";

export const useRevenue = () => {
  const [revenueData, setRevenueData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const data = await getDailyRevenue();
        setRevenueData(data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRevenue();
  }, []);

  return { revenueData, loading, error };
};
