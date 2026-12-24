import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../features/authentication/hooks/useAuth"
import { RouteConstants } from "../utils/routeConstants";
import { Loading } from "../../shared/components/Loading";

export const PublicRoutes = () => {
    const auth = useAuth();

    if(auth.isLoggedIn) return <Navigate to={RouteConstants.DASHBOARD} replace/>
    if(auth.isLoading) return <Loading />

    return <Outlet/>
}