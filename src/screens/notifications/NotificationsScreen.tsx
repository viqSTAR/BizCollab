import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { colors, gradients, borderRadius } from '../../styles/theme';

// Mock Notification Data
const mockNotifications = [
    { id: '1', type: 'like', user: 'Sarah Wilson', content: 'liked your update.', time: '2m ago', read: false },
    { id: '2', type: 'comment', user: 'Mike Chen', content: 'commented: "Great progress!"', time: '15m ago', read: false },
    { id: '3', type: 'invite', user: 'DesignCo', content: 'invited you to collaborate.', time: '1h ago', read: true },
    { id: '4', type: 'system', user: 'System', content: 'Your organization profile was verified.', time: '3h ago', read: true },
    { id: '5', type: 'mention', user: 'Alex Johnson', content: 'mentioned you in #general', time: '5h ago', read: true },
];

export const NotificationsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const { isDark, colors: themeColors } = useTheme();

    const getIcon = (type: string) => {
        switch (type) {
            case 'like': return { name: 'heart', color: colors.status.error };
            case 'comment': return { name: 'chatbubble', color: colors.primary[500] };
            case 'invite': return { name: 'person-add', color: colors.gold[500] };
            case 'system': return { name: 'information-circle', color: colors.aqua[500] };
            case 'mention': return { name: 'at', color: colors.status.warning };
            default: return { name: 'notifications', color: themeColors.text.muted };
        }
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
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={themeColors.text.primary} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: themeColors.text.primary }]}>Notifications</Text>
                    <TouchableOpacity>
                        <Text style={[styles.markRead, { color: colors.primary[600] }]}>Mark all read</Text>
                    </TouchableOpacity>
                </View>
            </BlurView>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                {mockNotifications.map((item) => {
                    const icon = getIcon(item.type);
                    return (
                        <TouchableOpacity
                            key={item.id}
                            style={[
                                styles.notificationItem,
                                {
                                    backgroundColor: item.read ? 'transparent' : (isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)'),
                                    borderColor: themeColors.glass.border
                                }
                            ]}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'white' }]}>
                                <Ionicons name={icon.name as any} size={20} color={icon.color} />
                            </View>
                            <View style={styles.contentContainer}>
                                <Text style={[styles.notificationText, { color: themeColors.text.primary }]}>
                                    <Text style={styles.boldText}>{item.user}</Text> {item.content}
                                </Text>
                                <Text style={[styles.timeText, { color: themeColors.text.muted }]}>{item.time}</Text>
                            </View>
                            {!item.read && <View style={styles.unreadDot} />}
                        </TouchableOpacity>
                    );
                })}

                <View style={styles.footer}>
                    <Text style={[styles.footerText, { color: themeColors.text.muted }]}>No more notifications</Text>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        paddingTop: 50,
        paddingBottom: 16,
        borderBottomWidth: 1,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    backButton: {
        padding: 4,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
    },
    markRead: {
        fontSize: 14,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingVertical: 10,
    },
    notificationItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    contentContainer: {
        flex: 1,
        gap: 4,
    },
    notificationText: {
        fontSize: 14,
        lineHeight: 20,
    },
    boldText: {
        fontWeight: '700',
    },
    timeText: {
        fontSize: 12,
    },
    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.primary[500],
        marginLeft: 8,
    },
    footer: {
        padding: 40,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 14,
    },
});
