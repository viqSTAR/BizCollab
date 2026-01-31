// Theme constants for BizCollab app
// Premium white, green, gold, and aqua theme with glassmorphism

export const colors = {
    // Primary Background
    background: {
        primary: '#FFFFFF',
        secondary: '#F8FAFC',
        tertiary: '#F1F5F9',
    },

    // Premium Green
    primary: {
        50: '#ecfdf5',
        100: '#d1fae5',
        200: '#a7f3d0',
        300: '#6ee7b7',
        400: '#34d399',
        500: '#10b981',
        600: '#059669',
        700: '#047857',
        800: '#065f46',
        900: '#064e3b',
    },

    // Gold Accent
    gold: {
        50: '#fffbeb',
        100: '#fef3c7',
        200: '#fde68a',
        300: '#fcd34d',
        400: '#fbbf24',
        500: '#f59e0b',
        600: '#d97706',
        700: '#b45309',
        800: '#92400e',
        900: '#78350f',
    },

    // Aqua Touch
    aqua: {
        50: '#ecfeff',
        100: '#cffafe',
        200: '#a5f3fc',
        300: '#67e8f9',
        400: '#22d3ee',
        500: '#06b6d4',
        600: '#0891b2',
        700: '#0e7490',
        800: '#155e75',
        900: '#164e63',
    },

    // Glass Effects
    glass: {
        white: 'rgba(255, 255, 255, 0.75)',
        light: 'rgba(255, 255, 255, 0.45)',
        ultraLight: 'rgba(255, 255, 255, 0.25)',
        dark: 'rgba(0, 0, 0, 0.08)',
    },

    // Text Colors
    text: {
        primary: '#1F2937',
        secondary: '#4B5563',
        muted: '#9CA3AF',
        inverse: '#FFFFFF',
    },

    // Status Colors
    status: {
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        info: '#06b6d4',
    },
};

// Role badge colors
export const roleBadgeColors: Record<string, { bg: string; text: string; border: string }> = {
    owner: { bg: colors.gold[100], text: colors.gold[800], border: colors.gold[400] },
    ceo: { bg: colors.gold[100], text: colors.gold[800], border: colors.gold[400] },
    cfo: { bg: colors.aqua[100], text: colors.aqua[800], border: colors.aqua[400] },
    cto: { bg: colors.primary[100], text: colors.primary[800], border: colors.primary[400] },
    manager: { bg: colors.primary[100], text: colors.primary[700], border: colors.primary[300] },
    lead: { bg: colors.aqua[100], text: colors.aqua[700], border: colors.aqua[300] },
    employee: { bg: '#F3F4F6', text: '#4B5563', border: '#E5E7EB' },
};

// Glassmorphism style presets
export const glassStyles = {
    card: {
        backgroundColor: colors.glass.white,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    cardLight: {
        backgroundColor: colors.glass.light,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    modal: {
        backgroundColor: colors.glass.white,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
};

// Gradient presets for LinearGradient
export const gradients = {
    primary: ['#10b981', '#059669'] as const,
    gold: ['#fbbf24', '#d97706'] as const,
    aqua: ['#22d3ee', '#0891b2'] as const,
    premium: ['#10b981', '#06b6d4'] as const,
    luxe: ['#f59e0b', '#10b981'] as const,
    background: ['#f0fdf4', '#ecfeff', '#fffbeb'] as const,
    hero: ['rgba(16, 185, 129, 0.1)', 'rgba(6, 182, 212, 0.05)', 'rgba(245, 158, 11, 0.03)'] as const,
};

// Animation durations
export const animations = {
    fast: 150,
    normal: 300,
    slow: 500,
    liquid: 800,
};

// Spacing
export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

// Border radius
export const borderRadius = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
};

export default {
    colors,
    roleBadgeColors,
    glassStyles,
    gradients,
    animations,
    spacing,
    borderRadius,
};
