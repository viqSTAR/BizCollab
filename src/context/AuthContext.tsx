import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, validateCredentials, mockUsers } from '../data/mockUsers';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
    signup: (userData: SignupData) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
    updateProfile: (updates: Partial<User>) => void;
}

interface SignupData {
    email: string;
    password: string;
    name: string;
    bio: string;
    role: 'business_owner' | 'employee';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate checking for existing session
        const checkSession = async () => {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            setIsLoading(false);
        };
        checkSession();
    }, []);

    const login = async (
        email: string,
        password: string
    ): Promise<{ success: boolean; error?: string }> => {
        setIsLoading(true);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        const validUser = validateCredentials(email, password);

        if (validUser) {
            setUser(validUser);
            setIsLoading(false);
            return { success: true };
        }

        setIsLoading(false);
        return { success: false, error: 'Invalid email or password' };
    };

    const signup = async (
        userData: SignupData
    ): Promise<{ success: boolean; error?: string }> => {
        setIsLoading(true);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Check if email already exists
        const existingUser = mockUsers.find(
            (u) => u.email.toLowerCase() === userData.email.toLowerCase()
        );
        if (existingUser) {
            setIsLoading(false);
            return { success: false, error: 'Email already in use' };
        }

        // Create new mock user
        const newUser: User = {
            id: `user-${Date.now()}`,
            email: userData.email,
            password: userData.password,
            name: userData.name,
            bio: userData.bio,
            role: userData.role,
            joinedAt: new Date().toISOString().split('T')[0],
            organizations: [],
        };

        // Add to mock users (in-memory only)
        mockUsers.push(newUser);
        setUser(newUser);
        setIsLoading(false);
        return { success: true };
    };

    const logout = () => {
        setUser(null);
    };

    const updateProfile = (updates: Partial<User>) => {
        if (user) {
            setUser({ ...user, ...updates });
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                isAuthenticated: !!user,
                login,
                signup,
                logout,
                updateProfile,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
