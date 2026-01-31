import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { StyleSheet, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { colors } from '../styles/theme';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import SignupScreen from '../screens/auth/SignupScreen';

// Main Screens
import HomeScreen from '../screens/home/HomeScreen';
import OrgsListScreen from '../screens/orgs/OrgsListScreen';
import OrgDetailScreen from '../screens/orgs/OrgDetailScreen';
import CreateOrgScreen from '../screens/orgs/CreateOrgScreen';
import EmployeeManagementScreen from '../screens/orgs/EmployeeManagementScreen';
import AnalyticsScreen from '../screens/orgs/AnalyticsScreen';
import GroupsScreen from '../screens/groups/GroupsScreen';
import ChannelScreen from '../screens/groups/ChannelScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { SearchScreen } from '../screens/search/SearchScreen';
import { NotificationsScreen } from '../screens/notifications/NotificationsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const OrgsStack = createStackNavigator();
const GroupsStack = createStackNavigator();


const OrgsNavigator = () => (
    <OrgsStack.Navigator screenOptions={{ headerShown: false }}>
        <OrgsStack.Screen name="OrgsList" component={OrgsListScreen} />
        <OrgsStack.Screen name="OrgDetail" component={OrgDetailScreen} />
        <OrgsStack.Screen name="CreateOrg" component={CreateOrgScreen} />
        <OrgsStack.Screen name="EmployeeManagement" component={EmployeeManagementScreen} />
        <OrgsStack.Screen name="Analytics" component={AnalyticsScreen} />
    </OrgsStack.Navigator>
);

const GroupsNavigator = () => (
    <GroupsStack.Navigator screenOptions={{ headerShown: false }}>
        <GroupsStack.Screen name="GroupsList" component={GroupsScreen} />
        <GroupsStack.Screen name="Channel" component={ChannelScreen} />
    </GroupsStack.Navigator>
);

const MainTabs = () => {
    const { isDark, colors: themeColors } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: keyof typeof Ionicons.glyphMap = 'home';
                    if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
                    else if (route.name === 'Orgs') iconName = focused ? 'business' : 'business-outline';
                    else if (route.name === 'Groups') iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    else if (route.name === 'Profile') iconName = focused ? 'person' : 'person-outline';
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: colors.primary[500],
                tabBarInactiveTintColor: themeColors.text.muted,
                tabBarStyle: [styles.tabBar, { borderTopColor: themeColors.glass.border }],
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarBackground: () => (
                    <BlurView intensity={isDark ? 30 : 80} tint={isDark ? 'dark' : 'light'} style={[StyleSheet.absoluteFill, { backgroundColor: isDark ? 'rgba(30, 41, 59, 0.5)' : 'rgba(255, 255, 255, 0.8)' }]} />
                ),
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Orgs" component={OrgsNavigator} />
            <Tab.Screen name="Groups" component={GroupsNavigatorWrapper} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};

// Wrapper to pass initial params for Groups
const GroupsNavigatorWrapper = ({ navigation }: any) => {
    return (
        <GroupsStack.Navigator screenOptions={{ headerShown: false }}>
            <GroupsStack.Screen
                name="GroupsList"
                component={GroupsScreen}
                initialParams={{ orgId: 'org-1' }}
            />
            <GroupsStack.Screen name="Channel" component={ChannelScreen} />
        </GroupsStack.Navigator>
    );
};

const AuthStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
);

export const AppNavigator = () => {
    const { isAuthenticated, isLoading } = useAuth();
    // We need to ensure ThemeProvider is wrapping this at a higher level, 
    // or we can't use useTheme here if it's not available.
    // However, App.tsx wraps everything in ThemeProvider, so useTheme is safe to use in child components.
    // But AppNavigator itself is a component.

    // To use useTheme hook inside MainTabs, MainTabs must be a component.

    if (isLoading) {
        return (
            <View style={styles.loading}>
                <Ionicons name="business" size={60} color={colors.primary[500]} />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {isAuthenticated ? (
                <Stack.Navigator screenOptions={{ headerShown: false, presentation: 'modal' }}>
                    <Stack.Screen name="MainTabs" component={MainTabs} />
                    <Stack.Screen name="Search" component={SearchScreen} />
                    <Stack.Screen name="Notifications" component={NotificationsScreen} />
                </Stack.Navigator>
            ) : (
                <AuthStack />
            )}
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background.primary },
    tabBar: {
        position: 'absolute',
        height: 85,
        borderTopWidth: 0,
        elevation: 0,
        backgroundColor: 'transparent',
        paddingTop: 10,
    },
    tabBarLabel: { fontSize: 11, fontWeight: '600', marginBottom: 8 },
});

export default AppNavigator;
