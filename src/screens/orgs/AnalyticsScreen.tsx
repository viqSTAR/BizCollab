import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useOrgs } from '../../context/OrgsContext';
import { useTheme } from '../../context/ThemeContext';
import { colors, gradients, borderRadius } from '../../styles/theme';

const { width } = Dimensions.get('window');

interface AnalyticsScreenProps {
    navigation: any;
    route: { params: { orgId: string } };
}

export const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({ navigation, route }) => {
    const { orgId } = route.params;
    const { getOrgById } = useOrgs();
    const { isDark, colors: themeColors } = useTheme();
    const org = getOrgById(orgId);

    if (!org) {
        return (
            <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
                <Text style={[styles.errorText, { color: themeColors.text.primary }]}>Organization not found</Text>
            </View>
        );
    }

    // Mock analytics data
    const analytics = {
        overview: {
            totalRevenue: '$125,430',
            growth: '+23.5%',
            activeProjects: 12,
            completedTasks: 89,
        },
        monthlyData: [
            { month: 'Jan', value: 65 },
            { month: 'Feb', value: 78 },
            { month: 'Mar', value: 82 },
            { month: 'Apr', value: 91 },
            { month: 'May', value: 85 },
            { month: 'Jun', value: 95 },
        ],
        teamPerformance: [
            { name: 'Engineering', score: 92, color: colors.primary[500] },
            { name: 'Design', score: 88, color: colors.gold[500] },
            { name: 'Marketing', score: 76, color: colors.aqua[500] },
            { name: 'Sales', score: 94, color: '#10B981' },
        ],
        topMetrics: [
            { icon: 'people', label: 'Team Members', value: org.memberCount.toString(), change: '+3' },
            { icon: 'git-branch', label: 'Collaborations', value: org.collaborations.length.toString(), change: '+2' },
            { icon: 'star', label: 'Rating', value: '4.8', change: '+0.2' },
            { icon: 'time', label: 'Avg Response', value: '2.3h', change: '-0.5h' },
        ],
    };

    const maxBarValue = Math.max(...analytics.monthlyData.map(d => d.value));

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

            {/* Header */}
            <LinearGradient colors={gradients.premium} style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={colors.text.inverse} />
                </TouchableOpacity>
                <View>
                    <Text style={styles.headerTitle}>Analytics</Text>
                    <Text style={styles.headerSubtitle}>{org.name}</Text>
                </View>
            </LinearGradient>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                {/* Overview Cards */}
                <View style={styles.overviewGrid}>
                    <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={styles.overviewCard}>
                        <View style={[styles.overviewCardInner, { backgroundColor: themeColors.card.background }]}>
                            <LinearGradient colors={gradients.primary} style={styles.overviewIcon}>
                                <Ionicons name="cash" size={20} color={colors.text.inverse} />
                            </LinearGradient>
                            <Text style={[styles.overviewValue, { color: themeColors.text.primary }]}>{analytics.overview.totalRevenue}</Text>
                            <Text style={[styles.overviewLabel, { color: themeColors.text.muted }]}>Total Revenue</Text>
                            <View style={styles.changePositive}>
                                <Ionicons name="arrow-up" size={12} color="#10B981" />
                                <Text style={styles.changeTextPositive}>{analytics.overview.growth}</Text>
                            </View>
                        </View>
                    </BlurView>

                    <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={styles.overviewCard}>
                        <View style={[styles.overviewCardInner, { backgroundColor: themeColors.card.background }]}>
                            <LinearGradient colors={gradients.gold} style={styles.overviewIcon}>
                                <Ionicons name="briefcase" size={20} color={colors.text.inverse} />
                            </LinearGradient>
                            <Text style={[styles.overviewValue, { color: themeColors.text.primary }]}>{analytics.overview.activeProjects}</Text>
                            <Text style={[styles.overviewLabel, { color: themeColors.text.muted }]}>Active Projects</Text>
                        </View>
                    </BlurView>
                </View>

                {/* Monthly Chart */}
                <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={styles.chartCard}>
                    <View style={[styles.chartCardInner, { backgroundColor: themeColors.card.background }]}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Monthly Performance</Text>
                        <View style={styles.chartContainer}>
                            {analytics.monthlyData.map((item, index) => (
                                <View key={item.month} style={styles.barContainer}>
                                    <View style={styles.barWrapper}>
                                        <LinearGradient
                                            colors={gradients.primary}
                                            style={[styles.bar, { height: (item.value / maxBarValue) * 120 }]}
                                        />
                                    </View>
                                    <Text style={[styles.barLabel, { color: themeColors.text.muted }]}>{item.month}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </BlurView>

                {/* Quick Metrics */}
                <Text style={[styles.sectionTitleOutside, { color: themeColors.text.primary }]}>Quick Metrics</Text>
                <View style={styles.metricsGrid}>
                    {analytics.topMetrics.map((metric, index) => (
                        <BlurView key={metric.label} intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={styles.metricCard}>
                            <View style={[styles.metricCardInner, { backgroundColor: themeColors.card.background }]}>
                                <Ionicons name={metric.icon as any} size={24} color={colors.primary[500]} />
                                <Text style={[styles.metricValue, { color: themeColors.text.primary }]}>{metric.value}</Text>
                                <Text style={[styles.metricLabel, { color: themeColors.text.muted }]}>{metric.label}</Text>
                                <Text style={[styles.metricChange, { color: metric.change.startsWith('+') || metric.change.startsWith('-') ? (metric.change.includes('-') && !metric.label.includes('Response') ? '#EF4444' : '#10B981') : themeColors.text.muted }]}>
                                    {metric.change}
                                </Text>
                            </View>
                        </BlurView>
                    ))}
                </View>

                {/* Team Performance */}
                <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={styles.performanceCard}>
                    <View style={[styles.performanceCardInner, { backgroundColor: themeColors.card.background }]}>
                        <Text style={[styles.sectionTitle, { color: themeColors.text.primary }]}>Team Performance</Text>
                        {analytics.teamPerformance.map((team, index) => (
                            <View key={team.name} style={styles.performanceRow}>
                                <Text style={[styles.teamName, { color: themeColors.text.primary }]}>{team.name}</Text>
                                <View style={styles.progressContainer}>
                                    <View style={[styles.progressBg, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' }]}>
                                        <LinearGradient
                                            colors={[team.color, team.color]}
                                            style={[styles.progressFill, { width: `${team.score}%` }]}
                                        />
                                    </View>
                                    <Text style={[styles.scoreText, { color: themeColors.text.primary }]}>{team.score}%</Text>
                                </View>
                            </View>
                        ))}
                    </View>
                </BlurView>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1 },
    errorText: { fontSize: 16, textAlign: 'center', marginTop: 100 },
    header: { paddingTop: 50, paddingBottom: 24, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', gap: 16 },
    backButton: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center', justifyContent: 'center',
    },
    headerTitle: { fontSize: 24, fontWeight: '700', color: colors.text.inverse },
    headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
    scrollView: { flex: 1 },
    scrollContent: { padding: 20 },
    overviewGrid: { flexDirection: 'row', gap: 12, marginBottom: 20 },
    overviewCard: {
        flex: 1, borderRadius: borderRadius.xl, overflow: 'hidden',
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    },
    overviewCardInner: { padding: 16, alignItems: 'center' },
    overviewIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
    overviewValue: { fontSize: 24, fontWeight: '700' },
    overviewLabel: { fontSize: 12, marginTop: 4 },
    changePositive: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 2 },
    changeTextPositive: { fontSize: 12, fontWeight: '600', color: '#10B981' },
    chartCard: {
        borderRadius: borderRadius.xl, overflow: 'hidden', marginBottom: 20,
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    },
    chartCardInner: { padding: 20 },
    sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16 },
    sectionTitleOutside: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
    chartContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 140 },
    barContainer: { alignItems: 'center', flex: 1 },
    barWrapper: { height: 120, justifyContent: 'flex-end' },
    bar: { width: 24, borderRadius: 6 },
    barLabel: { fontSize: 11, marginTop: 8 },
    metricsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 20 },
    metricCard: {
        width: (width - 52) / 2, borderRadius: borderRadius.xl, overflow: 'hidden',
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    },
    metricCardInner: { padding: 16, alignItems: 'center' },
    metricValue: { fontSize: 24, fontWeight: '700', marginTop: 8 },
    metricLabel: { fontSize: 12, marginTop: 4 },
    metricChange: { fontSize: 12, fontWeight: '600', marginTop: 4 },
    performanceCard: {
        borderRadius: borderRadius.xl, overflow: 'hidden',
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    },
    performanceCardInner: { padding: 20 },
    performanceRow: { marginBottom: 16 },
    teamName: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
    progressContainer: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    progressBg: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 4 },
    scoreText: { fontSize: 14, fontWeight: '700', width: 40, textAlign: 'right' },
});

export default AnalyticsScreen;
