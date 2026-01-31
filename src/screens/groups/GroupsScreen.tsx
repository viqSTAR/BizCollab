import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { getChannelsByOrgId, Channel, canAccessChannel } from '../../data/mockChannels';
import { getOrgById } from '../../data/mockOrgs';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import LockIndicator from '../../components/ui/LockIndicator';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface GroupsScreenProps {
    navigation: any;
    route: { params: { orgId: string } };
}

const channelIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
    announcements: 'megaphone',
    general: 'chatbubbles',
    collab: 'people',
    application: 'document-text',
    private: 'lock-closed',
};

const channelColors: Record<string, string> = {
    announcements: colors.gold[500],
    general: colors.primary[500],
    collab: colors.aqua[500],
    application: colors.primary[600],
    private: colors.gold[600],
};

export const GroupsScreen: React.FC<GroupsScreenProps> = ({ navigation, route }) => {
    const { orgId } = route.params;
    const { user } = useAuth();
    const { isDark, colors: themeColors } = useTheme();
    const org = getOrgById(orgId);
    const channels = getChannelsByOrgId(orgId);

    const userRole = org?.employees.find((e) => e.userId === user?.id)?.role || 'employee';

    const renderChannel = (channel: Channel) => {
        const hasAccess = canAccessChannel(channel, userRole);
        const icon = channelIcons[channel.type] || 'chatbubbles';
        const iconColor = channelColors[channel.type] || colors.primary[500];

        return (
            <TouchableOpacity
                key={channel.id}
                style={[styles.channelCard, !hasAccess && styles.channelCardLocked, { borderColor: themeColors.glass.border }]}
                activeOpacity={hasAccess ? 0.8 : 1}
                onPress={() => {
                    if (hasAccess) {
                        navigation.navigate('Channel', { channelId: channel.id, orgId });
                    }
                }}
            >
                <BlurView intensity={isDark ? 30 : 40} tint={isDark ? 'dark' : 'light'} style={[styles.channelBlur, { backgroundColor: themeColors.glass.white }]}>
                    <View style={styles.channelContent}>
                        <LinearGradient
                            colors={
                                hasAccess
                                    ? [iconColor, iconColor]
                                    : ['#9CA3AF', '#9CA3AF']
                            }
                            style={styles.channelIcon}
                        >
                            <Ionicons
                                name={icon}
                                size={22}
                                color={colors.text.inverse}
                            />
                        </LinearGradient>

                        <View style={styles.channelInfo}>
                            <View style={styles.channelNameRow}>
                                <Text style={[styles.channelName, !hasAccess && styles.lockedText, { color: hasAccess ? themeColors.text.primary : themeColors.text.muted }]}>
                                    {channel.name}
                                </Text>
                                {channel.unreadCount > 0 && hasAccess && (
                                    <View style={styles.unreadBadge}>
                                        <Text style={styles.unreadText}>{channel.unreadCount}</Text>
                                    </View>
                                )}
                            </View>
                            <Text style={[styles.channelDesc, !hasAccess && styles.lockedText, { color: themeColors.text.muted }]} numberOfLines={1}>
                                {channel.description}
                            </Text>
                        </View>

                        {channel.isLocked && (
                            <LockIndicator size="small" showText={!hasAccess} />
                        )}

                        {hasAccess && (
                            <Ionicons
                                name="chevron-forward"
                                size={20}
                                color={themeColors.text.muted}
                            />
                        )}
                    </View>
                </BlurView>
            </TouchableOpacity>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

            {!isDark && (
                <LinearGradient
                    colors={gradients.background}
                    style={StyleSheet.absoluteFillObject}
                />
            )}

            {/* Header */}
            <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={[styles.header, { borderBottomColor: themeColors.glass.border }]}>
                <View style={styles.headerContent}>
                    <TouchableOpacity
                        style={[styles.backButton, { backgroundColor: themeColors.glass.input }]}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="arrow-back" size={24} color={themeColors.text.primary} />
                    </TouchableOpacity>
                    <View style={styles.headerText}>
                        <Text style={[styles.title, { color: themeColors.text.primary }]}>Groups</Text>
                        <Text style={[styles.subtitle, { color: themeColors.text.secondary }]}>{org?.name}</Text>
                    </View>
                    <TouchableOpacity style={[styles.moreButton, { backgroundColor: themeColors.glass.input }]}>
                        <Ionicons name="ellipsis-horizontal" size={24} color={themeColors.text.primary} />
                    </TouchableOpacity>
                </View>
            </BlurView>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Channel Categories */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.secondary }]}>📢 Communication</Text>
                    {channels
                        .filter((c) => ['announcements', 'general'].includes(c.type))
                        .map(renderChannel)}
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.secondary }]}>🤝 Collaboration</Text>
                    {channels
                        .filter((c) => c.type === 'collab')
                        .map(renderChannel)}
                </View>

                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: themeColors.text.secondary }]}>📝 Internal</Text>
                    {channels
                        .filter((c) => ['application', 'private'].includes(c.type))
                        .map(renderChannel)}
                </View>

                {/* Access Info */}
                <View style={[styles.accessInfo, { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.5)' : colors.primary[50], borderColor: isDark ? themeColors.glass.border : colors.primary[200] }]}>
                    <Ionicons name="shield-checkmark" size={20} color={isDark ? themeColors.text.primary : colors.primary[600]} />
                    <Text style={[styles.accessText, { color: isDark ? themeColors.text.secondary : colors.primary[800] }]}>
                        Your role: <Text style={[styles.roleHighlight, { color: isDark ? themeColors.text.primary : colors.primary[800] }]}>{userRole.toUpperCase()}</Text>
                    </Text>
                </View>

                <View style={styles.bottomPadding} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background.primary,
    },
    header: {
        paddingTop: 50,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0, 0, 0, 0.05)',
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        gap: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerText: {
        flex: 1,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text.primary,
    },
    subtitle: {
        fontSize: 13,
        color: colors.text.secondary,
        marginTop: 2,
    },
    moreButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.secondary,
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    channelCard: {
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    channelCardLocked: {
        opacity: 0.7,
    },
    channelBlur: {
        backgroundColor: colors.glass.white,
    },
    channelContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    channelIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    channelInfo: {
        flex: 1,
    },
    channelNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    channelName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    channelDesc: {
        fontSize: 13,
        color: colors.text.muted,
        marginTop: 2,
    },
    lockedText: {
        color: colors.text.muted,
    },
    unreadBadge: {
        backgroundColor: colors.primary[500],
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: borderRadius.full,
    },
    unreadText: {
        fontSize: 11,
        fontWeight: '700',
        color: colors.text.inverse,
    },
    accessInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        padding: 16,
        backgroundColor: colors.primary[50],
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.primary[200],
    },
    accessText: {
        fontSize: 14,
        color: colors.primary[800],
    },
    roleHighlight: {
        fontWeight: '700',
    },
    bottomPadding: {
        height: 100,
    },
});

export default GroupsScreen;
