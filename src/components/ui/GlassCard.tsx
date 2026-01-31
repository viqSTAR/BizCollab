import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius } from '../../styles/theme';

interface GlassCardProps extends ViewProps {
    children: React.ReactNode;
    intensity?: number;
    gradientColors?: string[];
    style?: any;
}

export const GlassCard: React.FC<GlassCardProps> = ({
    children,
    intensity = 40,
    gradientColors,
    style,
    ...props
}) => {
    if (gradientColors) {
        return (
            <LinearGradient
                colors={gradientColors as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[styles.container, style]}
                {...props}
            >
                {children}
            </LinearGradient>
        );
    }

    return (
        <View style={[styles.container, style]} {...props}>
            <BlurView intensity={intensity} tint="light" style={StyleSheet.absoluteFill} />
            <View style={styles.content}>{children}</View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
        backgroundColor: colors.glass.white,
    },
    content: {
        padding: 16,
    },
});

export default GlassCard;
