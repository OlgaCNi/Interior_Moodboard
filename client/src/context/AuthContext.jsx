import { createContext, useContext, useState } from 'react';

export const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null
    });
    const [token, setToken] = useState(() => {
        return localStorage.getItem('token') || null;
    });

    function login(userData, jwtToken) {
        setUser(userData);
        setToken(jwtToken);
        localStorage.setItem('token', jwtToken);
        localStorage.setItem('user', JSON.stringify(userData))
    }

    function logout() {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user')
    }

    return (
        <AuthContext.Provider value={{user, token, login, logout}}>{children}</AuthContext.Provider>
    )
}