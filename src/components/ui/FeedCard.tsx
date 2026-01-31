import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius } from '../../styles/theme';
import { useTheme } from '../../context/ThemeContext';
import OrgLogo from './OrgLogo';

interface FeedCardProps {
    id: string;
    type: 'update' | 'announcement' | 'collaboration' | 'status';
    orgName: string;
    orgLogo?: string;
    title: string;
    content: string;
    timestamp: string;
    likes?: number;
    comments?: number;
    imageUrl?: string;
    onPress?: () => void;
    onLike?: () => void;
    onComment?: () => void;
}

const typeIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
    update: 'newspaper-outline',
    announcement: 'megaphone-outline',
    collaboration: 'people-outline',
    status: 'pulse-outline',
};

const typeColors: Record<string, string> = {
    update: colors.primary[500],
    announcement: colors.gold[500],
    collaboration: colors.aqua[500],
    status: colors.primary[400],
};

export const FeedCard: React.FC<FeedCardProps> = ({
    type,
    orgName,
    orgLogo,
    title,
    content,
    timestamp,
    likes = 0,
    comments = 0,
    imageUrl,
    onPress,
    onLike,
    onComment,
}) => {
    const { isDark, colors: themeColors } = useTheme();

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={onPress}
            style={[styles.container, { borderColor: themeColors.glass.border }]}
        >
            <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={[styles.blur, { backgroundColor: themeColors.glass.white }]}>
                <View style={styles.content}>
                    {/* Header */}
                    <View style={styles.header}>
                        <OrgLogo name={orgName} imageUrl={orgLogo} size="medium" />
                        <View style={styles.headerText}>
                            <Text style={[styles.orgName, { color: themeColors.text.primary }]}>{orgName}</Text>
                            <View style={styles.meta}>
                                <Ionicons
                                    name={typeIcons[type]}
                                    size={12}
                                    color={typeColors[type]}
                                />
                                <Text style={[styles.timestamp, { color: themeColors.text.muted }]}>{timestamp}</Text>
                            </View>
                        </View>
                        <View style={[styles.typeBadge, { backgroundColor: typeColors[type] }]}>
                            <Text style={styles.typeBadgeText}>
                                {type.charAt(0).toUpperCase() + type.slice(1)}
                            </Text>
                        </View>
                    </View>

                    {/* Body */}
                    <Text style={[styles.title, { color: themeColors.text.primary }]}>{title}</Text>
                    <Text style={[styles.text, { color: themeColors.text.secondary }]} numberOfLines={3}>
                        {content}
                    </Text>

                    {/* Image */}
                    {imageUrl && (
                        <Image
                            source={{ uri: imageUrl }}
                            style={styles.image}
                            resizeMode="cover"
                        />
                    )}

                    {/* Actions */}
                    <View style={[styles.actions, { borderTopColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0, 0, 0, 0.05)' }]}>
                        <TouchableOpacity style={styles.actionButton} onPress={onLike}>
                            <Ionicons name="heart-outline" size={20} color={themeColors.text.secondary} />
                            <Text style={[styles.actionText, { color: themeColors.text.secondary }]}>{likes}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton} onPress={onComment}>
                            <Ionicons name="chatbubble-outline" size={18} color={themeColors.text.secondary} />
                            <Text style={[styles.actionText, { color: themeColors.text.secondary }]}>{comments}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.actionButton}>
                            <Ionicons name="share-outline" size={20} color={themeColors.text.secondary} />
                        </TouchableOpacity>
                    </View>
                </View>
            </BlurView>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 16,
        marginVertical: 8,
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    blur: {
        flex: 1,
    },
    content: {
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    headerText: {
        flex: 1,
        marginLeft: 12,
    },
    orgName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    meta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 2,
        gap: 4,
    },
    timestamp: {
        fontSize: 12,
        color: colors.text.muted,
    },
    typeBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
    },
    typeBadgeText: {
        fontSize: 10,
        fontWeight: '600',
        color: colors.text.inverse,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 8,
    },
    text: {
        fontSize: 14,
        color: colors.text.secondary,
        lineHeight: 20,
    },
    image: {
        width: '100%',
        height: 180,
        borderRadius: borderRadius.lg,
        marginTop: 12,
    },
    actions: {
        flexDirection: 'row',
        marginTop: 16,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0, 0, 0, 0.05)',
        gap: 24,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    actionText: {
        fontSize: 14,
        color: colors.text.secondary,
    },
});

export default FeedCard;
