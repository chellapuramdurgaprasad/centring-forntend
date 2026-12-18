import { Navigate, Outlet } from "react-router";
import { useAuth } from "../features/authentication/hooks/useAuth";

export function ProtectedRoute(){
    const auth = useAuth() as any;

    if(!auth.isLoggedIn)    return <Navigate to={"/login"}/>

    return <Outlet/>
}