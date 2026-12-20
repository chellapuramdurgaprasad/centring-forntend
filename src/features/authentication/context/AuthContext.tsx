import React, { useMemo, useState } from "react";
import type { AuthContextType } from "../types/authentication.types";
import { clearLocalStorage } from "../../../shared/utils/localStorage";

export const AuthContext = React.createContext<null | AuthContextType>(null);

export const AuthProvider = ({ children }: any) => {
    const [authState, setAuthState] = useState({
        isLoggedIn: false,
        user: {}
    });

    console.log(authState)
    const login = ({isLoggedIn, user}: { isLoggedIn: boolean, user: any}) => {
        setAuthState(() => ({
            isLoggedIn,
            user
        }));
    }

    const logout = () => {
        clearLocalStorage();
        setAuthState(() => ({
            isLoggedIn: false,
            user: {}
        }))
    }

    const authValue = useMemo(() => {
        return {
            ...authState,
            login,
            logout
        }
    }, [authState])

    return (
        <AuthContext.Provider value={authValue}>
            {children}
        </AuthContext.Provider>
    )
}