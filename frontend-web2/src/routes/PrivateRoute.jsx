import { Navigate } from "react-router-dom";

function PrivateRoute({ children, roleRequired }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (
    roleRequired &&
    user?.role !== roleRequired &&  
    user?.role !== "ROOT"         
  ) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoute;
