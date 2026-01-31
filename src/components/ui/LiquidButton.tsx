import React, { useState } from 'react';
import {
    Text,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface LiquidButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'gold' | 'aqua' | 'outline';
    size?: 'small' | 'medium' | 'large';
    icon?: keyof typeof Ionicons.glyphMap;
    disabled?: boolean;
    loading?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export const LiquidButton: React.FC<LiquidButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    icon,
    disabled = false,
    loading = false,
    style,
    textStyle,
}) => {
    const [pressed, setPressed] = useState(false);

    const getGradientColors = (): string[] => {
        switch (variant) {
            case 'secondary': return gradients.secondary;
            case 'gold': return gradients.gold;
            case 'aqua': return gradients.aqua;
            case 'outline': return ['transparent', 'transparent'];
            default: return gradients.primary;
        }
    };

    const sizeStyles = {
        small: { paddingVertical: 8, paddingHorizontal: 16 },
        medium: { paddingVertical: 14, paddingHorizontal: 28 },
        large: { paddingVertical: 18, paddingHorizontal: 36 },
    };

    const textSizes = {
        small: 13,
        medium: 15,
        large: 17,
    };

    const iconSizes = {
        small: 16,
        medium: 20,
        large: 24,
    };

    const isOutline = variant === 'outline';

    return (
        <TouchableOpacity
            onPress={onPress}
            onPressIn={() => setPressed(true)}
            onPressOut={() => setPressed(false)}
            disabled={disabled || loading}
            activeOpacity={0.8}
            style={[style, { opacity: pressed ? 0.9 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }]}
        >
            <LinearGradient
                colors={getGradientColors() as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                    styles.button,
                    sizeStyles[size],
                    isOutline && styles.outlineButton,
                    disabled && styles.disabled,
                ]}
            >
                {loading ? (
                    <ActivityIndicator color={isOutline ? colors.primary[600] : colors.text.inverse} size="small" />
                ) : (
                    <>
                        {icon && (
                            <Ionicons
                                name={icon}
                                size={iconSizes[size]}
                                color={isOutline ? colors.primary[600] : colors.text.inverse}
                                style={styles.icon}
                            />
                        )}
                        <Text
                            style={[
                                styles.text,
                                { fontSize: textSizes[size] },
                                isOutline && styles.outlineText,
                                textStyle,
                            ]}
                        >
                            {title}
                        </Text>
                    </>
                )}
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: borderRadius.xl,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: colors.primary[500],
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    outlineButton: {
        borderWidth: 2,
        borderColor: colors.primary[500],
        shadowOpacity: 0,
        elevation: 0,
    },
    disabled: {
        opacity: 0.5,
    },
    text: {
        fontWeight: '700',
        color: colors.text.inverse,
        letterSpacing: 0.5,
    },
    outlineText: {
        color: colors.primary[600],
    },
    icon: {
        marginRight: 8,
    },
});

export default LiquidButton;
