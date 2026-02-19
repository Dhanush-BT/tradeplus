import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'tradepulse_users';
const SESSION_KEY = 'tradepulse_session';

// Helper: get all registered users from localStorage
const getStoredUsers = () => {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
};

// Helper: get current session
const getStoredSession = () => {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
        return null;
    }
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => getStoredSession());

    // Sync session to localStorage whenever it changes
    useEffect(() => {
        if (user) {
            localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        } else {
            localStorage.removeItem(SESSION_KEY);
        }
    }, [user]);

    /**
     * Register a new user.
     * Returns { success, message }
     */
    const signup = ({ fullname, email, password }) => {
        const users = getStoredUsers();

        // Check if email already exists
        if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
            return { success: false, message: 'An account with this email already exists.' };
        }

        const newUser = {
            id: crypto.randomUUID(),
            fullname,
            email: email.toLowerCase(),
            password, // In production this would be hashed
            createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        // Auto-login after signup
        const session = { id: newUser.id, fullname: newUser.fullname, email: newUser.email };
        setUser(session);

        return { success: true, message: 'Account created successfully!' };
    };

    /**
     * Login with email and password.
     * Returns { success, message }
     */
    const login = ({ email, password, remember }) => {
        const users = getStoredUsers();
        const found = users.find(
            (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (!found) {
            return { success: false, message: 'Invalid email or password.' };
        }

        const session = { id: found.id, fullname: found.fullname, email: found.email };
        setUser(session);

        return { success: true, message: 'Logged in successfully!' };
    };

    /**
     * Logout — clear session
     */
    const logout = () => {
        setUser(null);
    };

    const value = {
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
    return ctx;
};
