import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../features/authentication/hooks/useAuth";
import { RouteConstants } from "../utils/routeConstants";
import { Loading } from "../../shared/components/Loading";

export function ProtectedRoute(){
    const auth = useAuth();

    if(!auth.isLoggedIn)    return <Navigate to={RouteConstants.LOGIN} replace={true}/>
    if(auth.isLoading) return <Loading />

    return <Outlet/>
}