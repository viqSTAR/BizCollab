import React, { createContext, useContext, useState, ReactNode } from 'react';

type ThemeMode = 'light' | 'dark';

interface ThemeColors {
    background: {
        primary: string;
        secondary: string;
        tertiary: string;
    };
    text: {
        primary: string;
        secondary: string;
        muted: string;
        inverse: string;
    };
    glass: {
        white: string;
        dark: string;
        border: string;
        input: string;
    };
    card: {
        background: string;
        border: string;
    };
}

const lightColors: ThemeColors = {
    background: {
        primary: '#FFFFFF',
        secondary: '#F8FAFC',
        tertiary: '#F1F5F9',
    },
    text: {
        primary: '#1E293B',
        secondary: '#64748B',
        muted: '#94A3B8',
        inverse: '#FFFFFF',
    },
    glass: {
        white: 'rgba(255, 255, 255, 0.85)',
        dark: 'rgba(0, 0, 0, 0.05)',
        border: 'rgba(255, 255, 255, 0.6)',
        input: 'rgba(0, 0, 0, 0.05)',
    },
    card: {
        background: 'rgba(255, 255, 255, 0.85)',
        border: 'rgba(255, 255, 255, 0.6)',
    },
};

const darkColors: ThemeColors = {
    background: {
        primary: '#0F172A',
        secondary: '#1E293B',
        tertiary: '#334155',
    },
    text: {
        primary: '#F8FAFC',
        secondary: '#CBD5E1',
        muted: '#64748B',
        inverse: '#0F172A',
    },
    glass: {
        white: 'rgba(30, 41, 59, 0.9)',
        dark: 'rgba(255, 255, 255, 0.05)',
        border: 'rgba(255, 255, 255, 0.1)',
        input: 'rgba(255, 255, 255, 0.1)',
    },
    card: {
        background: 'rgba(30, 41, 59, 0.9)',
        border: 'rgba(255, 255, 255, 0.1)',
    },
};

interface ThemeContextType {
    mode: ThemeMode;
    colors: ThemeColors;
    isDark: boolean;
    toggleTheme: () => void;
    setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [mode, setMode] = useState<ThemeMode>('light');

    const toggleTheme = () => {
        setMode(prev => prev === 'light' ? 'dark' : 'light');
    };

    const setTheme = (newMode: ThemeMode) => {
        setMode(newMode);
    };

    const colors = mode === 'light' ? lightColors : darkColors;
    const isDark = mode === 'dark';

    return (
        <ThemeContext.Provider value={{ mode, colors, isDark, toggleTheme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = (): ThemeContextType => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export { lightColors, darkColors };
export default ThemeContext;
