import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import LiquidButton from '../../components/ui/LiquidButton';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface SignupScreenProps {
    navigation: any;
}

type RoleType = 'business_owner' | 'employee';

export const SignupScreen: React.FC<SignupScreenProps> = ({ navigation }) => {
    const { signup, isLoading } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        bio: '',
        role: 'business_owner' as RoleType,
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});

    const updateForm = (key: string, value: string) => {
        setFormData({ ...formData, [key]: value });
        if (errors[key]) {
            setErrors({ ...errors, [key]: '' });
        }
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Enter a valid email';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.bio.trim()) {
            newErrors.bio = 'Tell us a bit about yourself';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSignup = async () => {
        if (!validate()) return;

        const result = await signup({
            email: formData.email,
            password: formData.password,
            name: formData.name,
            bio: formData.bio,
            role: formData.role,
        });

        if (!result.success) {
            Alert.alert('Signup Failed', result.error || 'An error occurred');
        }
    };

    const RoleOption = ({
        role,
        title,
        description,
        icon,
    }: {
        role: RoleType;
        title: string;
        description: string;
        icon: keyof typeof Ionicons.glyphMap;
    }) => {
        const isSelected = formData.role === role;

        return (
            <TouchableOpacity
                style={[styles.roleOption, isSelected && styles.roleOptionSelected]}
                onPress={() => updateForm('role', role)}
                activeOpacity={0.8}
            >
                <View
                    style={[
                        styles.roleIconContainer,
                        isSelected && styles.roleIconContainerSelected,
                    ]}
                >
                    <Ionicons
                        name={icon}
                        size={20}
                        color={isSelected ? colors.text.inverse : colors.primary[600]}
                    />
                </View>
                <View style={styles.roleTextContainer}>
                    <Text
                        style={[
                            styles.roleTitle,
                            isSelected && styles.roleTitleSelected,
                        ]}
                    >
                        {title}
                    </Text>
                    <Text style={styles.roleDescription}>{description}</Text>
                </View>
                {isSelected && (
                    <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color={colors.primary[600]}
                    />
                )}
            </TouchableOpacity>
        );
    };

    return (
        <LinearGradient colors={gradients.background} style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => navigation.goBack()}
                        >
                            <Ionicons
                                name="arrow-back"
                                size={24}
                                color={colors.text.primary}
                            />
                        </TouchableOpacity>
                        <Text style={styles.title}>Create Account</Text>
                        <Text style={styles.subtitle}>
                            Join the business collaboration network
                        </Text>
                    </View>

                    {/* Signup Form */}
                    <BlurView intensity={50} tint="light" style={styles.formContainer}>
                        <View style={styles.formContent}>
                            {/* Name Input */}
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Full Name</Text>
                                <View
                                    style={[
                                        styles.inputContainer,
                                        errors.name && styles.inputError,
                                    ]}
                                >
                                    <Ionicons
                                        name="person-outline"
                                        size={20}
                                        color={colors.text.muted}
                                    />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter your name"
                                        placeholderTextColor={colors.text.muted}
                                        value={formData.name}
                                        onChangeText={(text) => updateForm('name', text)}
                                        autoCapitalize="words"
                                    />
                                </View>
                                {errors.name && (
                                    <Text style={styles.errorText}>{errors.name}</Text>
                                )}
                            </View>

                            {/* Email Input */}
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>Email</Text>
                                <View
                                    style={[
                                        styles.inputContainer,
                                        errors.email && styles.inputError,
                                    ]}
                                >
                                    <Ionicons
                                        name="mail-outline"
                                        size={20}
                                        color={colors.text.muted}
                                    />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter your email"
                                        placeholderTextColor={colors.text.muted}
                                        value={formData.email}
                                        onChangeText={(text) => updateForm('email', text)}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                {errors.email && (
                                    <Text style={styles.errorText}>{errors.email}</Text>
                                )}
                            </View>

                            {/* Password Inputs */}
                            <View style={styles.row}>
                                <View style={[styles.inputGroup, styles.halfWidth]}>
                                    <Text style={styles.label}>Password</Text>
                                    <View
                                        style={[
                                            styles.inputContainer,
                                            errors.password && styles.inputError,
                                        ]}
                                    >
                                        <Ionicons
                                            name="lock-closed-outline"
                                            size={20}
                                            color={colors.text.muted}
                                        />
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Password"
                                            placeholderTextColor={colors.text.muted}
                                            value={formData.password}
                                            onChangeText={(text) => updateForm('password', text)}
                                            secureTextEntry={!showPassword}
                                        />
                                    </View>
                                    {errors.password && (
                                        <Text style={styles.errorText}>{errors.password}</Text>
                                    )}
                                </View>

                                <View style={[styles.inputGroup, styles.halfWidth]}>
                                    <Text style={styles.label}>Confirm</Text>
                                    <View
                                        style={[
                                            styles.inputContainer,
                                            errors.confirmPassword && styles.inputError,
                                        ]}
                                    >
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Confirm"
                                            placeholderTextColor={colors.text.muted}
                                            value={formData.confirmPassword}
                                            onChangeText={(text) => updateForm('confirmPassword', text)}
                                            secureTextEntry={!showPassword}
                                        />
                                        <TouchableOpacity
                                            onPress={() => setShowPassword(!showPassword)}
                                        >
                                            <Ionicons
                                                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                                size={18}
                                                color={colors.text.muted}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                    {errors.confirmPassword && (
                                        <Text style={styles.errorText}>{errors.confirmPassword}</Text>
                                    )}
                                </View>
                            </View>

                            {/* Bio Input */}
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>About You</Text>
                                <View
                                    style={[
                                        styles.inputContainer,
                                        styles.textAreaContainer,
                                        errors.bio && styles.inputError,
                                    ]}
                                >
                                    <TextInput
                                        style={[styles.input, styles.textArea]}
                                        placeholder="Tell us about yourself and your business..."
                                        placeholderTextColor={colors.text.muted}
                                        value={formData.bio}
                                        onChangeText={(text) => updateForm('bio', text)}
                                        multiline
                                        numberOfLines={3}
                                        textAlignVertical="top"
                                    />
                                </View>
                                {errors.bio && (
                                    <Text style={styles.errorText}>{errors.bio}</Text>
                                )}
                            </View>

                            {/* Role Selection */}
                            <View style={styles.inputGroup}>
                                <Text style={styles.label}>I am a...</Text>
                                <RoleOption
                                    role="business_owner"
                                    title="Business Owner"
                                    description="I own or manage a business"
                                    icon="briefcase-outline"
                                />
                                <View style={{ height: 12 }} />
                                <RoleOption
                                    role="employee"
                                    title="Team Member"
                                    description="I work at an organization"
                                    icon="people-outline"
                                />
                            </View>

                            {/* Signup Button */}
                            <LiquidButton
                                title="Create Account"
                                onPress={handleSignup}
                                loading={isLoading}
                                variant="primary"
                                size="large"
                                style={styles.signupButton}
                            />

                            {/* Login Link */}
                            <View style={styles.loginContainer}>
                                <Text style={styles.loginText}>Already have an account?</Text>
                                <TouchableOpacity onPress={() => navigation.goBack()}>
                                    <Text style={styles.loginLink}>Sign In</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </BlurView>
                </ScrollView>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        padding: 24,
        paddingTop: 60,
    },
    header: {
        marginBottom: 24,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: colors.text.secondary,
    },
    formContainer: {
        borderRadius: borderRadius.xxl,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.6)',
    },
    formContent: {
        padding: 24,
        backgroundColor: colors.glass.white,
    },
    inputGroup: {
        marginBottom: 16,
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
        minHeight: 100,
        paddingTop: 16,
    },
    inputError: {
        borderColor: colors.status.error,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: colors.text.primary,
    },
    textArea: {
        height: 80,
    },
    errorText: {
        fontSize: 12,
        color: colors.status.error,
        marginTop: 4,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
    },
    halfWidth: {
        flex: 1,
    },
    roleOption: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: borderRadius.lg,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.08)',
        gap: 12,
    },
    roleOptionSelected: {
        borderColor: colors.primary[500],
        backgroundColor: colors.primary[50],
    },
    roleIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: colors.primary[50],
        alignItems: 'center',
        justifyContent: 'center',
    },
    roleIconContainerSelected: {
        backgroundColor: colors.primary[500],
    },
    roleTextContainer: {
        flex: 1,
    },
    roleTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.text.primary,
    },
    roleTitleSelected: {
        color: colors.primary[700],
    },
    roleDescription: {
        fontSize: 12,
        color: colors.text.muted,
        marginTop: 2,
    },
    signupButton: {
        marginTop: 8,
        marginBottom: 16,
    },
    loginContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 4,
    },
    loginText: {
        fontSize: 14,
        color: colors.text.secondary,
    },
    loginLink: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.primary[600],
    },
});

export default SignupScreen;
