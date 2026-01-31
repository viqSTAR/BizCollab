import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    RefreshControl,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { mockFeedItems, FeedItem } from '../../data/mockFeed';
import { getOrgsByUserId } from '../../data/mockOrgs';
import FeedCard from '../../components/ui/FeedCard';
import OrgLogo from '../../components/ui/OrgLogo';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface HomeScreenProps {
    navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const { user } = useAuth();
    const { isDark, toggleTheme, colors: themeColors } = useTheme();
    const [refreshing, setRefreshing] = useState(false);
    const [feedItems, setFeedItems] = useState<FeedItem[]>(mockFeedItems);

    const userOrgs = user ? getOrgsByUserId(user.id) : [];

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        // Simulate API refresh
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setFeedItems([...mockFeedItems].sort(() => Math.random() - 0.5));
        setRefreshing(false);
    }, []);

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const handleInsightsPress = () => {
        if (userOrgs.length > 0) {
            navigation.navigate('Orgs', {
                screen: 'Analytics',
                params: { orgId: userOrgs[0].id },
            });
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={themeColors.background.primary} />

            {/* Background Gradient */}
            {!isDark && (
                <LinearGradient
                    colors={gradients.background}
                    style={StyleSheet.absoluteFillObject}
                />
            )}

            {/* Header */}
            <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={[styles.header, { borderBottomColor: themeColors.glass.border }]}>
                <View style={styles.headerContent}>
                    <View style={styles.headerLeft}>
                        <Text style={[styles.greeting, { color: themeColors.text.secondary }]}>{getGreeting()}</Text>
                        <Text style={[styles.userName, { color: themeColors.text.primary }]}>{user?.name?.split(' ')[0] || 'User'}</Text>
                    </View>
                    <View style={styles.headerRight}>
                        <TouchableOpacity
                            style={[styles.iconButton, { backgroundColor: themeColors.glass.white, borderColor: themeColors.glass.dark }]}
                            onPress={toggleTheme}
                        >
                            <Ionicons name={isDark ? "sunny" : "moon"} size={22} color={themeColors.text.primary} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.iconButton, { backgroundColor: themeColors.glass.white, borderColor: themeColors.glass.dark }]}
                            onPress={() => navigation.navigate('Search')}
                        >
                            <Ionicons name="search" size={22} color={themeColors.text.primary} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.iconButton, { backgroundColor: themeColors.glass.white, borderColor: themeColors.glass.dark }]}
                            onPress={() => navigation.navigate('Notifications')}
                        >
                            <Ionicons name="notifications-outline" size={22} color={themeColors.text.primary} />
                            <View style={styles.notificationBadge} />
                        </TouchableOpacity>
                    </View>
                </View>
            </BlurView>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={[colors.primary[500]]}
                        tintColor={colors.primary[500]}
                    />
                }
                showsVerticalScrollIndicator={false}
            >
                {/* Quick Actions */}
                <View style={styles.section}>
                    <View style={styles.quickActions}>
                        <TouchableOpacity
                            style={styles.quickAction}
                            onPress={() => navigation.navigate('Orgs', { screen: 'CreateOrg' })}
                        >
                            <LinearGradient
                                colors={gradients.primary}
                                style={styles.quickActionGradient}
                            >
                                <Ionicons name="add" size={24} color={colors.text.inverse} />
                            </LinearGradient>
                            <Text style={[styles.quickActionText, { color: themeColors.text.secondary }]}>New Org</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.quickAction}>
                            <LinearGradient
                                colors={gradients.gold}
                                style={styles.quickActionGradient}
                            >
                                <Ionicons name="people" size={24} color={colors.text.inverse} />
                            </LinearGradient>
                            <Text style={[styles.quickActionText, { color: themeColors.text.secondary }]}>Collaborate</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.quickAction}>
                            <LinearGradient
                                colors={gradients.aqua}
                                style={styles.quickActionGradient}
                            >
                                <Ionicons name="megaphone" size={24} color={colors.text.inverse} />
                            </LinearGradient>
                            <Text style={[styles.quickActionText, { color: themeColors.text.secondary }]}>Announce</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.quickAction} onPress={handleInsightsPress}>
                            <LinearGradient
                                colors={['#C084FC', '#9333EA']}
                                style={styles.quickActionGradient}
                            >
                                <Ionicons name="analytics" size={24} color={colors.text.inverse} />
                            </LinearGradient>
                            <Text style={[styles.quickActionText, { color: themeColors.text.secondary }]}>Insights</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Your Organizations */}
                {userOrgs.length > 0 && (
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Your Organizations</Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Orgs')}>
                                <Text style={styles.seeAllText}>See All</Text>
                            </TouchableOpacity>
                        </View>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.orgsScroll}
                        >
                            {userOrgs.map((org) => (
                                <TouchableOpacity
                                    key={org.id}
                                    style={[styles.orgCard, { borderColor: themeColors.glass.border }]}
                                    onPress={() =>
                                        navigation.navigate('Orgs', {
                                            screen: 'OrgDetail',
                                            params: { orgId: org.id },
                                        })
                                    }
                                >
                                    <BlurView intensity={isDark ? 30 : 40} tint={isDark ? 'dark' : 'light'} style={[styles.orgCardBlur, { backgroundColor: themeColors.glass.white }]}>
                                        <View style={styles.orgCardContent}>
                                            <OrgLogo
                                                name={org.name}
                                                imageUrl={org.logo}
                                                size="large"
                                                variant="gradient"
                                            />
                                            <Text style={[styles.orgName, { color: themeColors.text.primary }]} numberOfLines={1}>
                                                {org.name}
                                            </Text>
                                            <View style={styles.orgMeta}>
                                                <Ionicons
                                                    name="people-outline"
                                                    size={14}
                                                    color={themeColors.text.muted}
                                                />
                                                <Text style={[styles.orgMetaText, { color: themeColors.text.muted }]}>
                                                    {org.memberCount} members
                                                </Text>
                                            </View>
                                            <View
                                                style={[
                                                    styles.statusDot,
                                                    {
                                                        backgroundColor:
                                                            org.status === 'active'
                                                                ? colors.primary[500]
                                                                : org.status === 'growing'
                                                                    ? colors.gold[500]
                                                                    : colors.aqua[500],
                                                        borderColor: themeColors.card.background
                                                    },
                                                ]}
                                            />
                                        </View>
                                    </BlurView>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>
                    </View>
                )}

                {/* Business Feed */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Business Feed</Text>
                        <View style={styles.filterRow}>
                            <TouchableOpacity style={styles.filterChip}>
                                <Text style={styles.filterChipTextActive}>All</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.filterChip, { backgroundColor: themeColors.glass.dark }]}>
                                <Text style={[styles.filterChipText, { color: themeColors.text.secondary }]}>Updates</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.filterChip, { backgroundColor: themeColors.glass.dark }]}>
                                <Text style={[styles.filterChipText, { color: themeColors.text.secondary }]}>Collabs</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {feedItems.map((item) => (
                        <FeedCard
                            key={item.id}
                            id={item.id}
                            type={item.type}
                            orgName={item.orgName}
                            orgLogo={item.orgLogo}
                            title={item.title}
                            content={item.content}
                            timestamp={item.timestamp}
                            likes={item.likes}
                            comments={item.comments}
                            imageUrl={item.imageUrl}
                        />
                    ))}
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    headerLeft: {},
    headerRight: {
        flexDirection: 'row',
        gap: 8,
    },
    greeting: {
        fontSize: 14,
        color: colors.text.secondary,
    },
    userName: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text.primary,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.05)',
    },
    notificationBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.status.error,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingTop: 16,
    },
    section: {
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    seeAllText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.primary[600],
    },
    quickActions: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: 20,
    },
    quickAction: {
        alignItems: 'center',
        gap: 8,
    },
    quickActionGradient: {
        width: 56,
        height: 56,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quickActionText: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.text.secondary,
    },
    orgsScroll: {
        paddingHorizontal: 20,
        gap: 12,
    },
    orgCard: {
        width: 140,
        height: 160,
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    orgCardBlur: {
        flex: 1,
        backgroundColor: colors.glass.white,
    },
    orgCardContent: {
        flex: 1,
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    orgName: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
        marginTop: 12,
        textAlign: 'center',
    },
    orgMeta: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 4,
    },
    orgMetaText: {
        fontSize: 12,
        color: colors.text.muted,
    },
    statusDot: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 10,
        height: 10,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.8)',
    },
    filterRow: {
        flexDirection: 'row',
        gap: 8,
    },
    filterChip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: borderRadius.full,
        backgroundColor: colors.primary[500],
    },
    filterChipInactive: {
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
    },
    filterChipText: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.text.secondary,
    },
    filterChipTextActive: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.text.inverse,
    },
    bottomPadding: {
        height: 100,
    },
});

export default HomeScreen;
