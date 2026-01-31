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
import { useAuth } from '../../context/AuthContext';
import { useOrgs } from '../../context/OrgsContext';
import { useTheme } from '../../context/ThemeContext';
import { Organization } from '../../data/mockOrgs';
import OrgLogo from '../../components/ui/OrgLogo';
import LiquidButton from '../../components/ui/LiquidButton';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface OrgsListScreenProps {
    navigation: any;
}

export const OrgsListScreen: React.FC<OrgsListScreenProps> = ({ navigation }) => {
    const { user } = useAuth();
    const { isDark, colors: themeColors } = useTheme();
    const { getOrgsByUserId } = useOrgs();
    const userOrgs = user ? getOrgsByUserId(user.id) : [];

    const renderOrgCard = (org: Organization) => {
        const userRole = org.employees.find((e) => e.userId === user?.id)?.role || 'employee';

        return (
            <TouchableOpacity
                key={org.id}
                style={[styles.orgCard, { borderColor: themeColors.glass.border }]}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('OrgDetail', { orgId: org.id })}
            >
                <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={[styles.orgCardBlur, { backgroundColor: themeColors.glass.white }]}>
                    <View style={styles.orgCardContent}>
                        <View style={styles.orgCardHeader}>
                            <OrgLogo
                                name={org.name}
                                imageUrl={org.logo}
                                size="large"
                                variant="gradient"
                            />
                            <View style={styles.orgInfo}>
                                <Text style={[styles.orgName, { color: themeColors.text.primary }]}>{org.name}</Text>
                                <Text style={styles.orgCategory}>{org.category}</Text>
                            </View>
                            <View
                                style={[
                                    styles.statusBadge,
                                    {
                                        backgroundColor:
                                            org.status === 'active'
                                                ? (isDark ? 'rgba(7, 89, 133, 0.2)' : colors.primary[100])
                                                : org.status === 'growing'
                                                    ? (isDark ? 'rgba(161, 98, 7, 0.2)' : colors.gold[100])
                                                    : (isDark ? 'rgba(13, 148, 136, 0.2)' : colors.aqua[100]),
                                    },
                                ]}
                            >
                                <Text
                                    style={[
                                        styles.statusText,
                                        {
                                            color:
                                                org.status === 'active'
                                                    ? (isDark ? '#38BDF8' : colors.primary[700])
                                                    : org.status === 'growing'
                                                        ? (isDark ? '#FACC15' : colors.gold[700])
                                                        : (isDark ? '#2DD4BF' : colors.aqua[700]),
                                        },
                                    ]}
                                >
                                    {org.status.charAt(0).toUpperCase() + org.status.slice(1)}
                                </Text>
                            </View>
                        </View>

                        <Text style={[styles.orgDescription, { color: themeColors.text.secondary }]} numberOfLines={2}>
                            {org.description}
                        </Text>

                        <View style={styles.orgStats}>
                            <View style={styles.statItem}>
                                <Ionicons
                                    name="people-outline"
                                    size={16}
                                    color={themeColors.text.muted}
                                />
                                <Text style={[styles.statText, { color: themeColors.text.muted }]}>{org.memberCount} members</Text>
                            </View>
                            <View style={styles.statItem}>
                                <Ionicons
                                    name="link-outline"
                                    size={16}
                                    color={themeColors.text.muted}
                                />
                                <Text style={[styles.statText, { color: themeColors.text.muted }]}>
                                    {org.collaborations.length} collabs
                                </Text>
                            </View>
                            <View style={[styles.roleChip, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : colors.primary[50], borderColor: isDark ? 'rgba(255,255,255,0.2)' : colors.primary[200] }]}>
                                <Text style={[styles.roleText, { color: isDark ? themeColors.text.primary : colors.primary[700] }]}>
                                    {userRole.toUpperCase()}
                                </Text>
                            </View>
                        </View>
                    </View>
                </BlurView>
            </TouchableOpacity>
        );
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
                    <Text style={[styles.title, { color: themeColors.text.primary }]}>Organizations</Text>
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => navigation.navigate('CreateOrg')}
                    >
                        <LinearGradient
                            colors={gradients.primary}
                            style={styles.addButtonGradient}
                        >
                            <Ionicons name="add" size={24} color={colors.text.inverse} />
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </BlurView>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Stats Card */}
                <BlurView intensity={isDark ? 30 : 40} tint={isDark ? 'dark' : 'light'} style={[styles.statsCard, { borderColor: themeColors.glass.border }]}>
                    <View style={[styles.statsContent, { backgroundColor: themeColors.glass.white }]}>
                        <View style={styles.statBox}>
                            <Text style={styles.statNumber}>{userOrgs.length}</Text>
                            <Text style={[styles.statLabel, { color: themeColors.text.muted }]}>Organizations</Text>
                        </View>
                        <View style={[styles.statDivider, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }]} />
                        <View style={styles.statBox}>
                            <Text style={styles.statNumber}>
                                {userOrgs.reduce((sum, org) => sum + org.collaborations.length, 0)}
                            </Text>
                            <Text style={[styles.statLabel, { color: themeColors.text.muted }]}>Collaborations</Text>
                        </View>
                        <View style={[styles.statDivider, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)' }]} />
                        <View style={styles.statBox}>
                            <Text style={styles.statNumber}>
                                {userOrgs.reduce((sum, org) => sum + org.memberCount, 0)}
                            </Text>
                            <Text style={[styles.statLabel, { color: themeColors.text.muted }]}>Total Team</Text>
                        </View>
                    </View>
                </BlurView>

                {/* Organizations List */}
                {userOrgs.length > 0 ? (
                    userOrgs.map(renderOrgCard)
                ) : (
                    <View style={styles.emptyState}>
                        <LinearGradient
                            colors={gradients.primary}
                            style={styles.emptyIcon}
                        >
                            <Ionicons
                                name="business-outline"
                                size={40}
                                color={colors.text.inverse}
                            />
                        </LinearGradient>
                        <Text style={[styles.emptyTitle, { color: themeColors.text.primary }]}>No Organizations Yet</Text>
                        <Text style={[styles.emptyText, { color: themeColors.text.secondary }]}>
                            Create your first organization to start collaborating with other
                            businesses
                        </Text>
                        <LiquidButton
                            title="Create Organization"
                            onPress={() => navigation.navigate('CreateOrg')}
                            variant="primary"
                            size="medium"
                            style={styles.emptyButton}
                        />
                    </View>
                )}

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
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.text.primary,
    },
    addButton: {
        borderRadius: 14,
        overflow: 'hidden',
    },
    addButtonGradient: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    statsCard: {
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
        marginBottom: 20,
    },
    statsContent: {
        flexDirection: 'row',
        padding: 20,
        backgroundColor: colors.glass.white,
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    statNumber: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.primary[600],
    },
    statLabel: {
        fontSize: 12,
        color: colors.text.muted,
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.08)',
        marginVertical: 4,
    },
    orgCard: {
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
        marginBottom: 16,
    },
    orgCardBlur: {
        flex: 1,
        backgroundColor: colors.glass.white,
    },
    orgCardContent: {
        padding: 20,
    },
    orgCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    orgInfo: {
        flex: 1,
        marginLeft: 16,
    },
    orgName: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    orgCategory: {
        fontSize: 14,
        color: colors.text.secondary,
        marginTop: 2,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    orgDescription: {
        fontSize: 14,
        color: colors.text.secondary,
        lineHeight: 20,
        marginBottom: 16,
    },
    orgStats: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    statItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    statText: {
        fontSize: 13,
        color: colors.text.muted,
    },
    roleChip: {
        marginLeft: 'auto',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
        backgroundColor: colors.primary[50],
        borderWidth: 1,
        borderColor: colors.primary[200],
    },
    roleText: {
        fontSize: 10,
        fontWeight: '600',
        color: colors.primary[700],
    },
    emptyState: {
        alignItems: 'center',
        padding: 40,
    },
    emptyIcon: {
        width: 80,
        height: 80,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 14,
        color: colors.text.secondary,
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 20,
    },
    emptyButton: {
        minWidth: 200,
    },
    bottomPadding: {
        height: 100,
    },
});

export default OrgsListScreen;
