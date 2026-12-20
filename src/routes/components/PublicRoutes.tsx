import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../features/authentication/hooks/useAuth"
import { RouteConstants } from "../utils/routeConstants";

export const PublicRoutes = () => {
    const auth = useAuth();

    if(auth.isLoggedIn) return <Navigate to={RouteConstants.DASHBOARD} replace/>

    return <Outlet/>
}