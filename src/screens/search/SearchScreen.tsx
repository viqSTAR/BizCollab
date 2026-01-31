import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { colors, gradients, borderRadius } from '../../styles/theme';

// Mock data for search results
const mockUsers = [
    { id: '1', name: 'Sarah Wilson', role: 'Designer', avatar: null },
    { id: '2', name: 'Mike Chen', role: 'Developer', avatar: null },
    { id: '3', name: 'Alex Johnson', role: 'Product Manager', avatar: null },
];

const mockOrgs = [
    { id: '1', name: 'TechFlow', category: 'Software', members: 128 },
    { id: '2', name: 'DesignCo', category: 'Creative', members: 45 },
    { id: '3', name: 'GreenEnergy', category: 'Energy', members: 892 },
];

const mockChannels = [
    { id: '1', name: 'marketing-updates', type: 'announcements' },
    { id: '2', name: 'general', type: 'general' },
    { id: '3', name: 'project-alpha', type: 'collab' },
];

export const SearchScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const { isDark, colors: themeColors } = useTheme();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState<'all' | 'people' | 'orgs' | 'channels'>('all');

    const renderFilterChip = (label: string, value: 'all' | 'people' | 'orgs' | 'channels') => (
        <TouchableOpacity
            style={[
                styles.filterChip,
                activeFilter === value
                    ? { backgroundColor: colors.primary[500] }
                    : { backgroundColor: themeColors.glass.dark, borderWidth: 1, borderColor: themeColors.glass.border }
            ]}
            onPress={() => setActiveFilter(value)}
        >
            <Text style={[
                styles.filterText,
                { color: activeFilter === value ? colors.text.inverse : themeColors.text.secondary }
            ]}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    return (
        <View style={[styles.container, { backgroundColor: themeColors.background.primary }]}>
            <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

            {!isDark && (
                <LinearGradient
                    colors={gradients.background}
                    style={StyleSheet.absoluteFillObject}
                />
            )}

            {/* Header with Search Bar */}
            <BlurView intensity={isDark ? 30 : 50} tint={isDark ? 'dark' : 'light'} style={[styles.header, { borderBottomColor: themeColors.glass.border }]}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={themeColors.text.primary} />
                    </TouchableOpacity>
                    <View style={[styles.searchBar, { backgroundColor: themeColors.glass.input, borderColor: themeColors.glass.border }]}>
                        <Ionicons name="search" size={20} color={themeColors.text.muted} />
                        <TextInput
                            style={[styles.searchInput, { color: themeColors.text.primary }]}
                            placeholder="Search anything..."
                            placeholderTextColor={themeColors.text.muted}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            autoFocus
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')}>
                                <Ionicons name="close-circle" size={18} color={themeColors.text.muted} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
                    {renderFilterChip('All', 'all')}
                    {renderFilterChip('People', 'people')}
                    {renderFilterChip('Organizations', 'orgs')}
                    {renderFilterChip('Channels', 'channels')}
                </ScrollView>
            </BlurView>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                {/* Recent Searches / Empty State */}
                {searchQuery.length === 0 ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="search-outline" size={48} color={themeColors.text.muted} style={{ opacity: 0.5 }} />
                        <Text style={[styles.emptyTitle, { color: themeColors.text.primary }]}>Discover</Text>
                        <Text style={[styles.emptyText, { color: themeColors.text.muted }]}>
                            Search for people, organizations, or channels to collaborate with.
                        </Text>
                    </View>
                ) : (
                    <View style={styles.resultsContainer}>
                        {/* Results would go here - Mocked for visual */}
                        {(activeFilter === 'all' || activeFilter === 'people') && (
                            <View style={styles.section}>
                                <Text style={[styles.sectionTitle, { color: themeColors.text.secondary }]}>People</Text>
                                {mockUsers.map(user => (
                                    <TouchableOpacity key={user.id} style={[styles.resultItem, { borderBottomColor: themeColors.glass.border }]}>
                                        <View style={[styles.avatarPlaceholder, { backgroundColor: colors.primary[100] }]}>
                                            <Text style={{ color: colors.primary[700], fontWeight: 'bold' }}>{user.name[0]}</Text>
                                        </View>
                                        <View style={styles.resultInfo}>
                                            <Text style={[styles.resultTitle, { color: themeColors.text.primary }]}>{user.name}</Text>
                                            <Text style={[styles.resultSubtitle, { color: themeColors.text.muted }]}>{user.role}</Text>
                                        </View>
                                        <Ionicons name="chevron-forward" size={20} color={themeColors.text.muted} />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {(activeFilter === 'all' || activeFilter === 'orgs') && (
                            <View style={styles.section}>
                                <Text style={[styles.sectionTitle, { color: themeColors.text.secondary }]}>Organizations</Text>
                                {mockOrgs.map(org => (
                                    <TouchableOpacity key={org.id} style={[styles.resultItem, { borderBottomColor: themeColors.glass.border }]}>
                                        <View style={[styles.iconPlaceholder, { backgroundColor: colors.gold[100] }]}>
                                            <Ionicons name="business" size={20} color={colors.gold[700]} />
                                        </View>
                                        <View style={styles.resultInfo}>
                                            <Text style={[styles.resultTitle, { color: themeColors.text.primary }]}>{org.name}</Text>
                                            <Text style={[styles.resultSubtitle, { color: themeColors.text.muted }]}>{org.category} • {org.members} members</Text>
                                        </View>
                                        <Ionicons name="chevron-forward" size={20} color={themeColors.text.muted} />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}

                        {(activeFilter === 'all' || activeFilter === 'channels') && (
                            <View style={styles.section}>
                                <Text style={[styles.sectionTitle, { color: themeColors.text.secondary }]}>Channels</Text>
                                {mockChannels.map(channel => (
                                    <TouchableOpacity key={channel.id} style={[styles.resultItem, { borderBottomColor: themeColors.glass.border }]}>
                                        <View style={[styles.iconPlaceholder, { backgroundColor: colors.aqua[100] }]}>
                                            <Ionicons name="chatbubbles" size={20} color={colors.aqua[700]} />
                                        </View>
                                        <View style={styles.resultInfo}>
                                            <Text style={[styles.resultTitle, { color: themeColors.text.primary }]}>#{channel.name}</Text>
                                            <Text style={[styles.resultSubtitle, { color: themeColors.text.muted }]}>{channel.type}</Text>
                                        </View>
                                        <Ionicons name="chevron-forward" size={20} color={themeColors.text.muted} />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>
                )}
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
    headerTop: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginBottom: 16,
        gap: 12,
    },
    backButton: {
        padding: 4,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        height: 44,
        borderRadius: 12,
        paddingHorizontal: 12,
        gap: 8,
        borderWidth: 1,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
    filterRow: {
        paddingHorizontal: 16,
        gap: 8,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    filterText: {
        fontSize: 14,
        fontWeight: '500',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
        gap: 12,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        marginTop: 16,
    },
    emptyText: {
        fontSize: 16,
        textAlign: 'center',
        maxWidth: '80%',
        lineHeight: 24,
    },
    resultsContainer: {
        gap: 24,
    },
    section: {
        gap: 12,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    resultItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        gap: 12,
    },
    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    resultInfo: {
        flex: 1,
    },
    resultTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    resultSubtitle: {
        fontSize: 14,
        marginTop: 2,
    },
});
