import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function ProtectedRoute() {
    const [loading, setLoading] = useState(true);
    const [authenticated, setAuthenticated] = useState(false);

    useEffect(() => {
        const checkAuth = async () => {
            const driver = sessionStorage.getItem("driver");

            if (driver) {
                setAuthenticated(true);
                setLoading(false);
                return;
            }

            try {
                const res = await axios.get(
                    "https://ride-app-backend-uydz.onrender.com/api/v1/driver/refresh-token",
                    {
                        withCredentials: true,
                    }
                );

                if (res.data.success) {
                    sessionStorage.setItem(
                        "driver",
                        JSON.stringify(res.data.data)
                    );
                    window.location.href = "/";
                    setAuthenticated(true);
                } else {
                    setAuthenticated(false);
                }
            } catch {
                setAuthenticated(false);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    if (loading) return <h1>Loading...</h1>;

    return authenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
