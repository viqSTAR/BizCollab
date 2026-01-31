import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getOrgById, Organization, Employee } from '../../data/mockOrgs';
import OrgLogo from '../../components/ui/OrgLogo';
import StatusBadge from '../../components/ui/StatusBadge';
import LiquidButton from '../../components/ui/LiquidButton';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface OrgDetailScreenProps {
    navigation: any;
    route: { params: { orgId: string } };
}

export const OrgDetailScreen: React.FC<OrgDetailScreenProps> = ({
    navigation,
    route,
}) => {
    const { orgId } = route.params;
    const { user } = useAuth();
    const { isDark, colors: themeColors } = useTheme();
    const org = getOrgById(orgId);
    const [activeTab, setActiveTab] = useState<'overview' | 'team' | 'collabs'>('overview');

    if (!org) {
        return (
            <View style={[styles.notFound, { backgroundColor: themeColors.background.primary }]}>
                <Text style={[styles.notFoundText, { color: themeColors.text.primary }]}>Organization not found</Text>
            </View>
        );
    }

    const isOwner = org.ownerId === user?.id;
    const userRole = org.employees.find((e) => e.userId === user?.id)?.role || 'employee';

    const renderEmployee = (employee: Employee) => (
        <TouchableOpacity
            key={employee.userId}
            style={[styles.employeeCard, { borderColor: themeColors.glass.border }]}
            activeOpacity={0.8}
        >
            <BlurView intensity={isDark ? 30 : 30} tint={isDark ? 'dark' : 'light'} style={[styles.employeeBlur, { backgroundColor: themeColors.glass.white }]}>
                <View style={styles.employeeContent}>
                    {employee.avatar ? (
                        <Image source={{ uri: employee.avatar }} style={styles.avatar} />
                    ) : (
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarText}>
                                {employee.name.charAt(0).toUpperCase()}
                            </Text>
                        </View>
                    )}
                    <View style={styles.employeeInfo}>
                        <Text style={[styles.employeeName, { color: themeColors.text.primary }]}>{employee.name}</Text>
                        <Text style={[styles.employeeDept, { color: themeColors.text.secondary }]}>{employee.department}</Text>
                    </View>
                    <StatusBadge role={employee.role} size="small" />
                </View>
            </BlurView>
        </TouchableOpacity>
    );

    const renderCollaboration = (collab: typeof org.collaborations[0]) => (
        <TouchableOpacity key={collab.partnerId} style={[styles.collabCard, { borderColor: themeColors.glass.border }]}>
            <BlurView intensity={isDark ? 30 : 30} tint={isDark ? 'dark' : 'light'} style={[styles.collabBlur, { backgroundColor: themeColors.glass.white }]}>
                <View style={styles.collabContent}>
                    <OrgLogo name={collab.partnerName} size="medium" variant="gradient" />
                    <View style={styles.collabInfo}>
                        <Text style={[styles.collabName, { color: themeColors.text.primary }]}>{collab.partnerName}</Text>
                        <Text style={[styles.collabDesc, { color: themeColors.text.secondary }]} numberOfLines={2}>
                            {collab.description}
                        </Text>
                    </View>
                    <View
                        style={[
                            styles.collabStatus,
                            {
                                backgroundColor:
                                    collab.type === 'active'
                                        ? (isDark ? 'rgba(7, 89, 133, 0.2)' : colors.primary[100])
                                        : collab.type === 'pending'
                                            ? (isDark ? 'rgba(161, 98, 7, 0.2)' : colors.gold[100])
                                            : (isDark ? 'rgba(13, 148, 136, 0.2)' : colors.aqua[100]),
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.collabStatusText,
                                {
                                    color:
                                        collab.type === 'active'
                                            ? (isDark ? '#38BDF8' : colors.primary[700])
                                            : collab.type === 'pending'
                                                ? (isDark ? '#FACC15' : colors.gold[700])
                                                : (isDark ? '#2DD4BF' : colors.aqua[700]),
                                },
                            ]}
                        >
                            {collab.type.toUpperCase()}
                        </Text>
                    </View>
                </View>
            </BlurView>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <StatusBar barStyle="light-content" />

            {/* Hero Section */}
            <LinearGradient colors={gradients.premium} style={styles.hero}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={colors.text.inverse} />
                </TouchableOpacity>

                <View style={styles.heroContent}>
                    <OrgLogo name={org.name} imageUrl={org.logo} size="xlarge" />
                    <Text style={styles.orgName}>{org.name}</Text>
                    <Text style={styles.orgCategory}>{org.category}</Text>

                    <View style={styles.heroStats}>
                        <View style={styles.heroStat}>
                            <Text style={styles.heroStatNumber}>{org.memberCount}</Text>
                            <Text style={styles.heroStatLabel}>Members</Text>
                        </View>
                        <View style={styles.heroStatDivider} />
                        <View style={styles.heroStat}>
                            <Text style={styles.heroStatNumber}>{org.collaborations.length}</Text>
                            <Text style={styles.heroStatLabel}>Collabs</Text>
                        </View>
                        <View style={styles.heroStatDivider} />
                        <View style={styles.heroStat}>
                            <Text style={styles.heroStatNumber}>{org.status}</Text>
                            <Text style={styles.heroStatLabel}>Status</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>

            {/* Tab Bar */}
            <View style={styles.tabBar}>
                {(['overview', 'team', 'collabs'] as const).map((tab) => (
                    <TouchableOpacity
                        key={tab}
                        style={[styles.tab, activeTab === tab ? styles.activeTab : { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }]}
                        onPress={() => setActiveTab(tab)}
                    >
                        <Text
                            style={[
                                styles.tabText,
                                activeTab === tab ? styles.activeTabText : { color: themeColors.text.secondary },
                            ]}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {activeTab === 'overview' && (
                    <>
                        {/* Description */}
                        <BlurView intensity={isDark ? 30 : 40} tint={isDark ? 'dark' : 'light'} style={[styles.card, { borderColor: themeColors.glass.border, backgroundColor: themeColors.glass.white }]}>
                            <View style={[styles.cardContent, { backgroundColor: 'transparent' }]}>
                                <Text style={[styles.cardTitle, { color: themeColors.text.primary }]}>About</Text>
                                <Text style={[styles.description, { color: themeColors.text.secondary }]}>{org.description}</Text>
                            </View>
                        </BlurView>

                        {/* Quick Actions */}
                        <View style={styles.quickActions}>
                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => navigation.navigate('Groups', { screen: 'GroupsList', params: { orgId } })}
                            >
                                <LinearGradient colors={gradients.primary} style={styles.actionGradient}>
                                    <Ionicons name="chatbubbles" size={22} color={colors.text.inverse} />
                                </LinearGradient>
                                <Text style={[styles.actionLabel, { color: themeColors.text.secondary }]}>Groups</Text>
                            </TouchableOpacity>

                            {isOwner && (
                                <TouchableOpacity
                                    style={styles.actionButton}
                                    onPress={() => navigation.navigate('EmployeeManagement', { orgId })}
                                >
                                    <LinearGradient colors={gradients.gold} style={styles.actionGradient}>
                                        <Ionicons name="people" size={22} color={colors.text.inverse} />
                                    </LinearGradient>
                                    <Text style={[styles.actionLabel, { color: themeColors.text.secondary }]}>Manage Team</Text>
                                </TouchableOpacity>
                            )}

                            <TouchableOpacity
                                style={styles.actionButton}
                                onPress={() => navigation.navigate('Analytics', { orgId })}
                            >
                                <LinearGradient colors={gradients.aqua} style={styles.actionGradient}>
                                    <Ionicons name="analytics" size={22} color={colors.text.inverse} />
                                </LinearGradient>
                                <Text style={[styles.actionLabel, { color: themeColors.text.secondary }]}>Analytics</Text>
                            </TouchableOpacity>
                        </View>
                    </>
                )}

                {activeTab === 'team' && (
                    <View style={styles.teamSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Team Members</Text>
                            {isOwner && (
                                <LiquidButton
                                    title="Add"
                                    onPress={() => setActiveTab('team')}
                                    variant="outline"
                                    size="small"
                                    icon="add"
                                />
                            )}
                        </View>
                        {org.employees.map(renderEmployee)}
                    </View>
                )}

                {activeTab === 'collabs' && (
                    <View style={styles.collabsSection}>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Collaborations</Text>
                            <LiquidButton
                                title="Find Partners"
                                onPress={() => { }}
                                variant="outline"
                                size="small"
                            />
                        </View>
                        {org.collaborations.length > 0 ? (
                            org.collaborations.map(renderCollaboration)
                        ) : (
                            <View style={styles.emptyCollabs}>
                                <Ionicons name="people-outline" size={48} color={themeColors.text.muted} />
                                <Text style={[styles.emptyText, { color: themeColors.text.primary }]}>No collaborations yet</Text>
                                <Text style={[styles.emptySubtext, { color: themeColors.text.muted }]}>
                                    Start partnering with other businesses
                                </Text>
                            </View>
                        )}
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
    notFound: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notFoundText: {
        fontSize: 18,
        color: colors.text.secondary,
    },
    hero: {
        paddingTop: 50,
        paddingBottom: 30,
        paddingHorizontal: 20,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    heroContent: {
        alignItems: 'center',
    },
    orgName: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text.inverse,
        marginTop: 16,
    },
    orgCategory: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.8)',
        marginTop: 4,
    },
    heroStats: {
        flexDirection: 'row',
        marginTop: 24,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: borderRadius.xl,
        paddingVertical: 16,
        paddingHorizontal: 24,
    },
    heroStat: {
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    heroStatDivider: {
        width: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
    },
    heroStatNumber: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text.inverse,
    },
    heroStatLabel: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.8)',
        marginTop: 4,
    },
    tabBar: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingVertical: 16,
        gap: 12,
    },
    tab: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: borderRadius.full,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
    },
    activeTab: {
        backgroundColor: colors.primary[500],
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.secondary,
    },
    activeTabText: {
        color: colors.text.inverse,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
        paddingTop: 0,
    },
    card: {
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    cardContent: {
        padding: 20,
        backgroundColor: colors.glass.white,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 8,
    },
    description: {
        fontSize: 14,
        color: colors.text.secondary,
        lineHeight: 22,
    },
    quickActions: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 20,
    },
    actionButton: {
        flex: 1,
        alignItems: 'center',
    },
    actionGradient: {
        width: 56,
        height: 56,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    actionLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.text.secondary,
        textAlign: 'center',
    },
    teamSection: {},
    collabsSection: {},
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    employeeCard: {
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    employeeBlur: {
        backgroundColor: colors.glass.white,
    },
    employeeContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 14,
    },
    avatarPlaceholder: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: colors.primary[500],
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.inverse,
    },
    employeeInfo: {
        flex: 1,
    },
    employeeName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    employeeDept: {
        fontSize: 13,
        color: colors.text.muted,
        marginTop: 2,
    },
    collabCard: {
        borderRadius: borderRadius.lg,
        overflow: 'hidden',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    collabBlur: {
        backgroundColor: colors.glass.white,
    },
    collabContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 12,
    },
    collabInfo: {
        flex: 1,
    },
    collabName: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    collabDesc: {
        fontSize: 13,
        color: colors.text.muted,
        marginTop: 2,
    },
    collabStatus: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: borderRadius.full,
    },
    collabStatusText: {
        fontSize: 10,
        fontWeight: '600',
    },
    emptyCollabs: {
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
        marginTop: 16,
    },
    emptySubtext: {
        fontSize: 14,
        color: colors.text.muted,
        marginTop: 4,
    },
    bottomPadding: {
        height: 100,
    },
});

export default OrgDetailScreen;
