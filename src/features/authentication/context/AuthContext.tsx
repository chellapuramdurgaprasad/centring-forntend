import React, { useEffect, useMemo, useState } from "react";
import type { AuthContextType } from "../types/authentication.types";
import { refresh } from "../services/authentication";

export const AuthContext = React.createContext<null | AuthContextType>(null);

export const AuthProvider = ({ children }: any) => {
    const [authState, setAuthState] = useState({
        isLoggedIn: false,
        user: {},
        isLoading: false
    });

    const login = async ({ isLoggedIn, user }: { isLoggedIn: boolean, user: any}) => {
        setAuthState(() => ({
            isLoggedIn,
            user,
            isLoading: false
        }));
    }

    const logout = () => {
        setAuthState(() => ({
            isLoggedIn: false,
            user: {},
            isLoading: false
        }))
    }

    const authValue = useMemo(() => {
        return {
            ...authState,
            login,
            logout
        }
    }, [authState])

    useEffect(() => {
        const verifyUser = async () => {
            setAuthState(prev => ({...prev, isLoading: true}));
            try{
                const response = await refresh();
                login({
                    isLoggedIn: true,
                    user: response
                })
                setAuthState(prev => ({...prev, isLoading: false}));
            }catch(e){
                setAuthState(prev => ({...prev, isLoading: false}));
            }
        }

        verifyUser();
    }, [])

    return (
        <AuthContext.Provider value={authValue}>
            {children}
        </AuthContext.Provider>
    )
}