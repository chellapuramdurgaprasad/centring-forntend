import React, { useState } from "react";

export const AuthContext = React.createContext(null as unknown);

export const AuthProvider = ({ children }: any) => {
    const [authState, setAuthState] = useState({
        isLoggedIn: false,
        user: {}
    });

    return (
        <AuthContext.Provider value={authState}>
            {children}
        </AuthContext.Provider>
    )
}