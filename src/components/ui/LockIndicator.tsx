import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius } from '../../styles/theme';

interface LockIndicatorProps {
    size?: 'small' | 'medium' | 'large';
    showText?: boolean;
}

export const LockIndicator: React.FC<LockIndicatorProps> = ({
    size = 'medium',
    showText = true,
}) => {
    const getSize = () => {
        switch (size) {
            case 'small':
                return { icon: 12, padding: 4, font: 10 };
            case 'large':
                return { icon: 20, padding: 10, font: 14 };
            default:
                return { icon: 16, padding: 6, font: 12 };
        }
    };

    const dimensions = getSize();

    return (
        <View
            style={[
                styles.container,
                { paddingHorizontal: dimensions.padding, paddingVertical: dimensions.padding / 1.5 },
            ]}
        >
            <Ionicons name="lock-closed" size={dimensions.icon} color={colors.gold[600]} />
            {showText && (
                <Text style={[styles.text, { fontSize: dimensions.font }]}>
                    Restricted
                </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.gold[50],
        borderRadius: borderRadius.full,
        borderWidth: 1,
        borderColor: colors.gold[200],
        gap: 4,
    },
    text: {
        color: colors.gold[700],
        fontWeight: '600',
    },
});

export default LockIndicator;
