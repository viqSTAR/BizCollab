import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getOrgsByUserId } from '../../data/mockOrgs';
import LiquidButton from '../../components/ui/LiquidButton';
import { colors, gradients, borderRadius } from '../../styles/theme';

export const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const { user, logout } = useAuth();
    const { isDark, colors: themeColors } = useTheme();
    const userOrgs = user ? getOrgsByUserId(user.id) : [];

    const menuItems = [
        { icon: 'person-outline', label: 'Edit Profile', onPress: () => { } },
        { icon: 'notifications-outline', label: 'Notifications', onPress: () => { } },
        { icon: 'shield-checkmark-outline', label: 'Privacy & Security', onPress: () => { } },
        { icon: 'color-palette-outline', label: 'Appearance', onPress: () => { } },
        { icon: 'help-circle-outline', label: 'Help & Support', onPress: () => { } },
        { icon: 'information-circle-outline', label: 'About', onPress: () => { } },
    ];

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <StatusBar barStyle="light-content" />
            <LinearGradient colors={gradients.premium} style={styles.hero}>
                <View style={styles.heroContent}>
                    {user?.avatar ? (
                        <Image source={{ uri: user.avatar }} style={styles.avatar} />
                    ) : (
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
                        </View>
                    )}
                    <Text style={styles.userName}>{user?.name}</Text>
                    <Text style={styles.userEmail}>{user?.email}</Text>
                    <View style={styles.roleBadge}>
                        <Text style={styles.roleText}>{user?.role === 'business_owner' ? 'Business Owner' : 'Team Member'}</Text>
                    </View>
                    <View style={styles.stats}>
                        <View style={styles.stat}>
                            <Text style={styles.statNum}>{userOrgs.length}</Text>
                            <Text style={styles.statLabel}>Orgs</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.stat}>
                            <Text style={styles.statNum}>{userOrgs.reduce((s, o) => s + o.collaborations.length, 0)}</Text>
                            <Text style={styles.statLabel}>Collabs</Text>
                        </View>
                    </View>
                </View>
            </LinearGradient>
            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                <BlurView intensity={isDark ? 30 : 40} tint={isDark ? 'dark' : 'light'} style={[styles.bioCard, { backgroundColor: themeColors.glass.white, borderColor: themeColors.glass.border }]}>
                    <View style={[styles.bioContent, { backgroundColor: 'transparent' }]}>
                        <Text style={[styles.bioTitle, { color: themeColors.text.primary }]}>About</Text>
                        <Text style={[styles.bioText, { color: themeColors.text.secondary }]}>{user?.bio || 'No bio yet'}</Text>
                    </View>
                </BlurView>
                <BlurView intensity={isDark ? 30 : 40} tint={isDark ? 'dark' : 'light'} style={[styles.menuCard, { backgroundColor: themeColors.glass.white, borderColor: themeColors.glass.border }]}>
                    <View style={[styles.menuContent, { backgroundColor: 'transparent' }]}>
                        {menuItems.map((item, i) => (
                            <TouchableOpacity key={i} style={[styles.menuItem, { borderBottomColor: themeColors.glass.border }]} onPress={item.onPress}>
                                <View style={[styles.menuItemIcon, { backgroundColor: isDark ? 'rgba(255, 255, 255, 0.1)' : colors.primary[50] }]}>
                                    <Ionicons name={item.icon as any} size={22} color={isDark ? themeColors.text.primary : colors.primary[600]} />
                                </View>
                                <Text style={[styles.menuItemLabel, { color: themeColors.text.primary }]}>{item.label}</Text>
                                <Ionicons name="chevron-forward" size={20} color={themeColors.text.muted} />
                            </TouchableOpacity>
                        ))}
                    </View>
                </BlurView>
                <LiquidButton title="Sign Out" onPress={logout} variant="outline" size="large" style={styles.logoutBtn} />
                <Text style={[styles.version, { color: themeColors.text.muted }]}>BizCollab v1.0.0</Text>
                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background.primary },
    hero: { paddingTop: 60, paddingBottom: 30, paddingHorizontal: 20 },
    heroContent: { alignItems: 'center' },
    avatar: { width: 100, height: 100, borderRadius: 30, borderWidth: 4, borderColor: 'rgba(255,255,255,0.3)' },
    avatarPlaceholder: { width: 100, height: 100, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
    avatarText: { fontSize: 40, fontWeight: '700', color: colors.text.inverse },
    userName: { fontSize: 24, fontWeight: '700', color: colors.text.inverse, marginTop: 16 },
    userEmail: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
    roleBadge: { marginTop: 12, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 16, paddingVertical: 6, borderRadius: borderRadius.full },
    roleText: { fontSize: 12, fontWeight: '600', color: colors.text.inverse },
    stats: { flexDirection: 'row', marginTop: 20, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: borderRadius.lg, paddingVertical: 12, paddingHorizontal: 24 },
    stat: { alignItems: 'center', paddingHorizontal: 20 },
    statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
    statNum: { fontSize: 20, fontWeight: '700', color: colors.text.inverse },
    statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
    scrollView: { flex: 1 },
    scrollContent: { padding: 20 },
    bioCard: { borderRadius: borderRadius.xl, overflow: 'hidden', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.6)' },
    bioContent: { padding: 20, backgroundColor: colors.glass.white },
    bioTitle: { fontSize: 16, fontWeight: '700', color: colors.text.primary, marginBottom: 8 },
    bioText: { fontSize: 14, color: colors.text.secondary, lineHeight: 22 },
    menuCard: { borderRadius: borderRadius.xl, overflow: 'hidden', marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.6)' },
    menuContent: { backgroundColor: colors.glass.white },
    menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
    menuItemIcon: { width: 40, height: 40, borderRadius: 12, backgroundColor: colors.primary[50], alignItems: 'center', justifyContent: 'center', marginRight: 12 },
    menuItemLabel: { flex: 1, fontSize: 16, fontWeight: '500', color: colors.text.primary },
    logoutBtn: { marginBottom: 16 },
    version: { textAlign: 'center', fontSize: 12, color: colors.text.muted },
});

export default ProfileScreen;
