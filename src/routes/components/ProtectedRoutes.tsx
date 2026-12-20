import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../features/authentication/hooks/useAuth";
import { RouteConstants } from "../utils/routeConstants";

export function ProtectedRoute(){
    const auth = useAuth();

    if(!auth.isLoggedIn)    return <Navigate to={RouteConstants.LOGIN} replace={true}/>

    return <Outlet/>
}