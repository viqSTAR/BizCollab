import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface OrgLogoProps {
    name: string;
    imageUrl?: string;
    size?: 'small' | 'medium' | 'large' | 'xlarge';
    variant?: 'default' | 'gradient';
}

export const OrgLogo: React.FC<OrgLogoProps> = ({
    name,
    imageUrl,
    size = 'medium',
    variant = 'default',
}) => {
    const getSize = () => {
        switch (size) {
            case 'small':
                return { container: 36, font: 14 };
            case 'large':
                return { container: 64, font: 24 };
            case 'xlarge':
                return { container: 80, font: 30 };
            default:
                return { container: 48, font: 18 };
        }
    };

    const dimensions = getSize();
    const initials = name
        .split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    if (imageUrl) {
        return (
            <View
                style={[
                    styles.container,
                    {
                        width: dimensions.container,
                        height: dimensions.container,
                        borderRadius: dimensions.container / 2.5,
                    },
                ]}
            >
                <Image
                    source={{ uri: imageUrl }}
                    style={[
                        styles.image,
                        {
                            width: dimensions.container,
                            height: dimensions.container,
                            borderRadius: dimensions.container / 2.5,
                        },
                    ]}
                />
            </View>
        );
    }

    if (variant === 'gradient') {
        return (
            <LinearGradient
                colors={gradients.premium}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[
                    styles.container,
                    {
                        width: dimensions.container,
                        height: dimensions.container,
                        borderRadius: dimensions.container / 2.5,
                    },
                ]}
            >
                <Text style={[styles.initials, { fontSize: dimensions.font }]}>
                    {initials}
                </Text>
            </LinearGradient>
        );
    }

    return (
        <View
            style={[
                styles.container,
                styles.defaultBg,
                {
                    width: dimensions.container,
                    height: dimensions.container,
                    borderRadius: dimensions.container / 2.5,
                },
            ]}
        >
            <Text
                style={[
                    styles.initials,
                    styles.defaultText,
                    { fontSize: dimensions.font },
                ]}
            >
                {initials}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    image: {
        resizeMode: 'cover',
    },
    initials: {
        fontWeight: '700',
        color: colors.text.inverse,
    },
    defaultBg: {
        backgroundColor: colors.primary[500],
    },
    defaultText: {
        color: colors.text.inverse,
    },
});

export default OrgLogo;
