import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { useOrgs } from '../../context/OrgsContext';
import { orgCategories } from '../../data/mockOrgs';
import LiquidButton from '../../components/ui/LiquidButton';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface CreateOrgScreenProps {
    navigation: any;
}

export const CreateOrgScreen: React.FC<CreateOrgScreenProps> = ({ navigation }) => {
    const { user } = useAuth();
    const { addOrganization } = useOrgs();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        category: '',
    });
    const [isLoading, setIsLoading] = useState(false);

    const updateForm = (key: string, value: string) => {
        setFormData({ ...formData, [key]: value });
    };

    const handleCreate = async () => {
        if (!formData.name.trim()) {
            Alert.alert('Error', 'Please enter an organization name');
            return;
        }
        if (!formData.category) {
            Alert.alert('Error', 'Please select a category');
            return;
        }
        if (!user) {
            Alert.alert('Error', 'You must be logged in to create an organization');
            return;
        }

        setIsLoading(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Add organization using context
        const newOrg = addOrganization({
            name: formData.name.trim(),
            description: formData.description.trim() || `A ${formData.category} organization.`,
            category: formData.category,
            ownerId: user.id,
            employees: [{
                userId: user.id,
                name: user.name,
                avatar: user.avatar,
                role: 'owner',
                department: 'Executive',
                joinedAt: new Date().toISOString().split('T')[0],
            }],
            collaborations: [],
            memberCount: 1,
            status: 'active',
        });

        setIsLoading(false);
        Alert.alert(
            'Success!',
            `${formData.name} has been created successfully!`,
            [{ text: 'View Organization', onPress: () => navigation.replace('OrgDetail', { orgId: newOrg.id }) }]
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />

            <LinearGradient
                colors={gradients.background}
                style={StyleSheet.absoluteFillObject}
            />

            {/* Header */}
            <BlurView intensity={50} tint="light" style={styles.header}>
                <View style={styles.headerContent}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="close" size={24} color={colors.text.primary} />
                    </TouchableOpacity>
                    <Text style={styles.title}>Create Organization</Text>
                    <View style={{ width: 40 }} />
                </View>
            </BlurView>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Preview Card */}
                <BlurView intensity={40} tint="light" style={styles.previewCard}>
                    <View style={styles.previewContent}>
                        <LinearGradient
                            colors={gradients.premium}
                            style={styles.previewLogo}
                        >
                            <Text style={styles.previewInitials}>
                                {formData.name
                                    ? formData.name
                                        .split(' ')
                                        .map((w) => w[0])
                                        .join('')
                                        .toUpperCase()
                                        .slice(0, 2)
                                    : 'ORG'}
                            </Text>
                        </LinearGradient>
                        <Text style={styles.previewName}>
                            {formData.name || 'Organization Name'}
                        </Text>
                        <Text style={styles.previewCategory}>
                            {formData.category || 'Select a category'}
                        </Text>
                    </View>
                </BlurView>

                {/* Form */}
                <BlurView intensity={40} tint="light" style={styles.formCard}>
                    <View style={styles.formContent}>
                        {/* Name Input */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Organization Name *</Text>
                            <View style={styles.inputContainer}>
                                <Ionicons
                                    name="business-outline"
                                    size={20}
                                    color={colors.text.muted}
                                />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter organization name"
                                    placeholderTextColor={colors.text.muted}
                                    value={formData.name}
                                    onChangeText={(text) => updateForm('name', text)}
                                />
                            </View>
                        </View>

                        {/* Category Selection */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Category *</Text>
                            <View style={styles.categoryGrid}>
                                {orgCategories.slice(0, 8).map((category) => (
                                    <TouchableOpacity
                                        key={category}
                                        style={[
                                            styles.categoryChip,
                                            formData.category === category && styles.categoryChipActive,
                                        ]}
                                        onPress={() => updateForm('category', category)}
                                    >
                                        <Text
                                            style={[
                                                styles.categoryChipText,
                                                formData.category === category && styles.categoryChipTextActive,
                                            ]}
                                        >
                                            {category}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Description Input */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Description</Text>
                            <View style={[styles.inputContainer, styles.textAreaContainer]}>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    placeholder="Tell others about your organization..."
                                    placeholderTextColor={colors.text.muted}
                                    value={formData.description}
                                    onChangeText={(text) => updateForm('description', text)}
                                    multiline
                                    numberOfLines={4}
                                    textAlignVertical="top"
                                />
                            </View>
                        </View>

                        {/* Info Box */}
                        <View style={styles.infoBox}>
                            <Ionicons name="information-circle" size={20} color={colors.aqua[600]} />
                            <Text style={styles.infoText}>
                                As the creator, you'll be the owner with full control over the
                                organization, including managing employees and settings.
                            </Text>
                        </View>

                        {/* Create Button */}
                        <LiquidButton
                            title="Create Organization"
                            onPress={handleCreate}
                            loading={isLoading}
                            variant="primary"
                            size="large"
                            style={styles.createButton}
                        />
                    </View>
                </BlurView>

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
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text.primary,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        padding: 20,
    },
    previewCard: {
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    previewContent: {
        padding: 30,
        alignItems: 'center',
        backgroundColor: colors.glass.white,
    },
    previewLogo: {
        width: 80,
        height: 80,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    previewInitials: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.text.inverse,
    },
    previewName: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.text.primary,
        marginTop: 16,
        textAlign: 'center',
    },
    previewCategory: {
        fontSize: 14,
        color: colors.text.secondary,
        marginTop: 4,
    },
    formCard: {
        borderRadius: borderRadius.xl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    formContent: {
        padding: 20,
        backgroundColor: colors.glass.white,
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.text.primary,
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: borderRadius.lg,
        paddingHorizontal: 16,
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.08)',
        gap: 12,
    },
    textAreaContainer: {
        alignItems: 'flex-start',
        minHeight: 120,
        paddingTop: 16,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: colors.text.primary,
    },
    textArea: {
        height: 100,
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    categoryChip: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: borderRadius.full,
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    categoryChipActive: {
        backgroundColor: colors.primary[50],
        borderColor: colors.primary[500],
    },
    categoryChipText: {
        fontSize: 13,
        fontWeight: '500',
        color: colors.text.secondary,
    },
    categoryChipTextActive: {
        color: colors.primary[700],
        fontWeight: '600',
    },
    infoBox: {
        flexDirection: 'row',
        padding: 16,
        backgroundColor: colors.aqua[50],
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.aqua[200],
        gap: 12,
        marginBottom: 20,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        color: colors.aqua[800],
        lineHeight: 20,
    },
    createButton: {
        marginTop: 4,
    },
    bottomPadding: {
        height: 100,
    },
});

export default CreateOrgScreen;
