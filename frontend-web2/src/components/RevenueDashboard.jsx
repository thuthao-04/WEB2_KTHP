import React, { useMemo } from "react";
import { useRevenue } from "../hooks/useRevenue";
import { Spinner, Alert, Card, Row, Col } from "react-bootstrap";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import "../assets/styles/RevenueDashboard.css";

export default function RevenueDashboard() {
  const { revenueData, loading, error } = useRevenue();

  const stats = useMemo(() => {
    if (!revenueData || revenueData.length === 0) return {};

    const totalRevenueAll = revenueData.reduce(
      (sum, item) => sum + Number(item.totalRevenue),
      0
    );
    const totalCustomersAll = revenueData.reduce(
      (sum, item) => sum + item.totalCustomers,
      0
    );
    const today = new Date().toISOString().split("T")[0];
    const todayStats = revenueData.find((d) => d.date === today);
    const highestRevenue = Math.max(
      ...revenueData.map((d) => Number(d.totalRevenue))
    );

    return {
      totalRevenueAll,
      totalCustomersAll,
      todayRevenue: todayStats?.totalRevenue || 0,
      todayCustomers: todayStats?.totalCustomers || 0,
      highestRevenue,
    };
  }, [revenueData]);

  if (loading)
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );

  if (error)
    return (
      <Alert variant="danger" className="m-3">
        Lỗi tải dữ liệu thống kê doanh thu!
      </Alert>
    );

  return (
    <div className="revenue-dashboard p-4">
      {/* --- Cards Section --- */}
      <Row className="mb-4">
        <Col md={3}>
          <Card className="stat-card bg-gradient-primary text-white">
            <Card.Body>
              <h6>Doanh thu hôm nay</h6>
              <h3>{Number(stats.todayRevenue).toLocaleString("vi-VN")} ₫</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="stat-card bg-gradient-info text-white">
            <Card.Body>
              <h6>Khách hôm nay</h6>
              <h3>{stats.todayCustomers}</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="stat-card bg-gradient-warning text-white">
            <Card.Body>
              <h6>Doanh thu cao nhất</h6>
              <h3>{Number(stats.highestRevenue).toLocaleString("vi-VN")} ₫</h3>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="stat-card bg-gradient-danger text-white">
            <Card.Body>
              <h6>Tổng doanh thu</h6>
              <h3>{Number(stats.totalRevenueAll).toLocaleString("vi-VN")} ₫</h3>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* --- Chart Section --- */}
      <Card className="chart-card shadow-sm p-4">
        <h5 className="mb-3 text-center">Biểu đồ doanh thu theo ngày</h5>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart
            data={revenueData}
            margin={{ top: 20, right: 30, left: 0, bottom: 10 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4e73df" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#4e73df" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip
              formatter={(value) =>
                value.toLocaleString("vi-VN", {
                  style: "currency",
                  currency: "VND",
                })
              }
            />

            <Line
              type="monotone"
              dataKey="totalRevenue"
              stroke="#4e73df"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorRevenue)"
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

    </div>
  );
}
