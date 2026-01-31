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

interface LoginScreenProps {
    navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
    const { login, isLoading } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const validate = (): boolean => {
        const newErrors: { email?: string; password?: string } = {};

        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Enter a valid email';
        }

        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = async () => {
        if (!validate()) return;

        const result = await login(email, password);
        if (!result.success) {
            Alert.alert('Login Failed', result.error || 'An error occurred');
        }
    };

    const fillDemoCredentials = () => {
        setEmail('john@bizcollab.com');
        setPassword('password123');
        setErrors({});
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
                >
                    {/* Header */}
                    <View style={styles.header}>
                        <LinearGradient
                            colors={gradients.premium}
                            style={styles.logoContainer}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                        >
                            <Ionicons name="business" size={40} color={colors.text.inverse} />
                        </LinearGradient>
                        <Text style={styles.title}>BizCollab</Text>
                        <Text style={styles.subtitle}>
                            Connect • Collaborate • Grow
                        </Text>
                    </View>

                    {/* Login Form */}
                    <BlurView intensity={50} tint="light" style={styles.formContainer}>
                        <View style={styles.formContent}>
                            <Text style={styles.formTitle}>Welcome Back</Text>
                            <Text style={styles.formSubtitle}>
                                Sign in to continue to your dashboard
                            </Text>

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
                                        value={email}
                                        onChangeText={(text) => {
                                            setEmail(text);
                                            if (errors.email) setErrors({ ...errors, email: undefined });
                                        }}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                    />
                                </View>
                                {errors.email && (
                                    <Text style={styles.errorText}>{errors.email}</Text>
                                )}
                            </View>

                            {/* Password Input */}
                            <View style={styles.inputGroup}>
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
                                        placeholder="Enter your password"
                                        placeholderTextColor={colors.text.muted}
                                        value={password}
                                        onChangeText={(text) => {
                                            setPassword(text);
                                            if (errors.password) setErrors({ ...errors, password: undefined });
                                        }}
                                        secureTextEntry={!showPassword}
                                    />
                                    <TouchableOpacity
                                        onPress={() => setShowPassword(!showPassword)}
                                    >
                                        <Ionicons
                                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                                            size={20}
                                            color={colors.text.muted}
                                        />
                                    </TouchableOpacity>
                                </View>
                                {errors.password && (
                                    <Text style={styles.errorText}>{errors.password}</Text>
                                )}
                            </View>

                            {/* Demo Credentials Button */}
                            <TouchableOpacity
                                style={styles.demoButton}
                                onPress={fillDemoCredentials}
                            >
                                <Ionicons
                                    name="flash-outline"
                                    size={16}
                                    color={colors.aqua[600]}
                                />
                                <Text style={styles.demoText}>Use demo credentials</Text>
                            </TouchableOpacity>

                            {/* Login Button */}
                            <LiquidButton
                                title="Sign In"
                                onPress={handleLogin}
                                loading={isLoading}
                                variant="primary"
                                size="large"
                                style={styles.loginButton}
                            />

                            {/* Sign Up Link */}
                            <View style={styles.signupContainer}>
                                <Text style={styles.signupText}>Don't have an account?</Text>
                                <TouchableOpacity
                                    onPress={() => navigation.navigate('Signup')}
                                >
                                    <Text style={styles.signupLink}>Sign Up</Text>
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
        justifyContent: 'center',
        padding: 24,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
    },
    logoContainer: {
        width: 80,
        height: 80,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 32,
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
    formTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text.primary,
        textAlign: 'center',
        marginBottom: 4,
    },
    formSubtitle: {
        fontSize: 14,
        color: colors.text.secondary,
        textAlign: 'center',
        marginBottom: 24,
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
    inputError: {
        borderColor: colors.status.error,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: colors.text.primary,
    },
    errorText: {
        fontSize: 12,
        color: colors.status.error,
        marginTop: 4,
    },
    demoButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginBottom: 20,
        paddingVertical: 8,
    },
    demoText: {
        fontSize: 14,
        color: colors.aqua[600],
        fontWeight: '500',
    },
    loginButton: {
        marginBottom: 16,
    },
    signupContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 4,
    },
    signupText: {
        fontSize: 14,
        color: colors.text.secondary,
    },
    signupLink: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.primary[600],
    },
});

export default LoginScreen;
