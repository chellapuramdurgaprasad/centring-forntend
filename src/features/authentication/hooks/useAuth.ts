import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import type { AuthContextType } from "../types/authentication.types";

export function useAuth(){
    return useContext(AuthContext) as AuthContextType;
}