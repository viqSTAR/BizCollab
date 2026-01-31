import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    Image,
    TextInput,
    Alert,
    Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { getOrgById, Employee } from '../../data/mockOrgs';
import StatusBadge, { RoleType } from '../../components/ui/StatusBadge';
import LiquidButton from '../../components/ui/LiquidButton';
import { colors, gradients, borderRadius } from '../../styles/theme';

interface EmployeeManagementScreenProps {
    navigation: any;
    route: { params: { orgId: string } };
}

const ROLES: RoleType[] = ['ceo', 'cfo', 'cto', 'manager', 'lead', 'employee'];

export const EmployeeManagementScreen: React.FC<EmployeeManagementScreenProps> = ({
    navigation,
    route,
}) => {
    const { orgId } = route.params;
    const org = getOrgById(orgId);
    const [employees, setEmployees] = useState<Employee[]>(org?.employees || []);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
    const [newName, setNewName] = useState('');
    const [newRole, setNewRole] = useState<RoleType>('employee');
    const [newDepartment, setNewDepartment] = useState('');

    if (!org) {
        return (
            <View style={styles.notFound}>
                <Text style={styles.notFoundText}>Organization not found</Text>
            </View>
        );
    }

    const handleAddEmployee = () => {
        setEditingEmployee(null);
        setNewName('');
        setNewRole('employee');
        setNewDepartment('');
        setModalVisible(true);
    };

    const handleEditEmployee = (employee: Employee) => {
        setEditingEmployee(employee);
        setNewName(employee.name);
        setNewRole(employee.role as RoleType);
        setNewDepartment(employee.department);
        setModalVisible(true);
    };

    const handleSave = () => {
        if (!newName.trim()) {
            Alert.alert('Error', 'Please enter a name');
            return;
        }

        if (editingEmployee) {
            setEmployees(employees.map(e =>
                e.userId === editingEmployee.userId
                    ? { ...e, name: newName, role: newRole, department: newDepartment }
                    : e
            ));
        } else {
            const newEmployee: Employee = {
                userId: `user-${Date.now()}`,
                name: newName,
                role: newRole,
                department: newDepartment,
                joinedAt: new Date().toISOString().split('T')[0],
            };
            setEmployees([...employees, newEmployee]);
        }
        setModalVisible(false);
    };

    const handleRemove = (userId: string) => {
        Alert.alert(
            'Remove Employee',
            'Are you sure you want to remove this employee?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Remove',
                    style: 'destructive',
                    onPress: () => setEmployees(employees.filter(e => e.userId !== userId)),
                },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Header */}
            <LinearGradient colors={gradients.premium} style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={colors.text.inverse} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Manage Team</Text>
                <Text style={styles.headerSubtitle}>{org.name}</Text>
            </LinearGradient>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                {/* Stats */}
                <View style={styles.statsRow}>
                    <BlurView intensity={60} tint="light" style={styles.statCard}>
                        <View style={styles.statCardInner}>
                            <Text style={styles.statNumber}>{employees.length}</Text>
                            <Text style={styles.statLabel}>Total</Text>
                        </View>
                    </BlurView>
                    <BlurView intensity={60} tint="light" style={styles.statCard}>
                        <View style={styles.statCardInner}>
                            <Text style={styles.statNumber}>
                                {employees.filter(e => ['ceo', 'cfo', 'cto', 'owner'].includes(e.role)).length}
                            </Text>
                            <Text style={styles.statLabel}>Executives</Text>
                        </View>
                    </BlurView>
                    <BlurView intensity={60} tint="light" style={styles.statCard}>
                        <View style={styles.statCardInner}>
                            <Text style={styles.statNumber}>
                                {employees.filter(e => ['manager', 'lead'].includes(e.role)).length}
                            </Text>
                            <Text style={styles.statLabel}>Managers</Text>
                        </View>
                    </BlurView>
                </View>

                {/* Add Button */}
                <LiquidButton
                    title="Add New Employee"
                    onPress={handleAddEmployee}
                    icon="person-add"
                    variant="primary"
                    style={styles.addButton}
                />

                {/* Employee List */}
                <Text style={styles.sectionTitle}>Team Members</Text>
                {employees.map(employee => (
                    <BlurView key={employee.userId} intensity={50} tint="light" style={styles.employeeCard}>
                        <View style={styles.employeeInner}>
                            <View style={styles.employeeLeft}>
                                <View style={styles.avatarContainer}>
                                    {employee.avatar ? (
                                        <Image source={{ uri: employee.avatar }} style={styles.avatar} />
                                    ) : (
                                        <LinearGradient colors={gradients.primary} style={styles.avatarPlaceholder}>
                                            <Text style={styles.avatarText}>{employee.name.charAt(0)}</Text>
                                        </LinearGradient>
                                    )}
                                </View>
                                <View style={styles.employeeInfo}>
                                    <Text style={styles.employeeName}>{employee.name}</Text>
                                    <Text style={styles.employeeDept}>{employee.department}</Text>
                                    <StatusBadge role={employee.role as RoleType} size="small" />
                                </View>
                            </View>
                            <View style={styles.employeeActions}>
                                <TouchableOpacity
                                    style={styles.editBtn}
                                    onPress={() => handleEditEmployee(employee)}
                                >
                                    <Ionicons name="pencil" size={18} color={colors.primary[600]} />
                                </TouchableOpacity>
                                {employee.role !== 'owner' && (
                                    <TouchableOpacity
                                        style={styles.removeBtn}
                                        onPress={() => handleRemove(employee.userId)}
                                    >
                                        <Ionicons name="trash-outline" size={18} color="#ef4444" />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    </BlurView>
                ))}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Add/Edit Modal */}
            <Modal visible={modalVisible} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <BlurView intensity={80} tint="light" style={styles.modalContent}>
                        <View style={styles.modalInner}>
                            <Text style={styles.modalTitle}>
                                {editingEmployee ? 'Edit Employee' : 'Add Employee'}
                            </Text>

                            <Text style={styles.inputLabel}>Name *</Text>
                            <TextInput
                                style={styles.input}
                                value={newName}
                                onChangeText={setNewName}
                                placeholder="Enter name"
                                placeholderTextColor={colors.text.muted}
                            />

                            <Text style={styles.inputLabel}>Department</Text>
                            <TextInput
                                style={styles.input}
                                value={newDepartment}
                                onChangeText={setNewDepartment}
                                placeholder="e.g. Engineering, Marketing"
                                placeholderTextColor={colors.text.muted}
                            />

                            <Text style={styles.inputLabel}>Role</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.rolesScroll}>
                                {ROLES.map(role => (
                                    <TouchableOpacity
                                        key={role}
                                        style={[styles.roleChip, newRole === role && styles.roleChipActive]}
                                        onPress={() => setNewRole(role)}
                                    >
                                        <Text style={[styles.roleChipText, newRole === role && styles.roleChipTextActive]}>
                                            {role.toUpperCase()}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>

                            <View style={styles.modalActions}>
                                <LiquidButton
                                    title="Cancel"
                                    onPress={() => setModalVisible(false)}
                                    variant="outline"
                                    size="medium"
                                    style={{ flex: 1 }}
                                />
                                <LiquidButton
                                    title={editingEmployee ? 'Save' : 'Add'}
                                    onPress={handleSave}
                                    variant="primary"
                                    size="medium"
                                    style={{ flex: 1 }}
                                />
                            </View>
                        </View>
                    </BlurView>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background.secondary },
    notFound: { flex: 1, alignItems: 'center', justifyContent: 'center' },
    notFoundText: { fontSize: 18, color: colors.text.secondary },
    header: { paddingTop: 50, paddingBottom: 24, paddingHorizontal: 20 },
    backButton: {
        width: 40, height: 40, borderRadius: 12,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center', justifyContent: 'center', marginBottom: 16,
    },
    headerTitle: { fontSize: 24, fontWeight: '700', color: colors.text.inverse },
    headerSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
    scrollView: { flex: 1 },
    scrollContent: { padding: 20 },
    statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
    statCard: {
        flex: 1, borderRadius: borderRadius.xl, overflow: 'hidden',
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)',
    },
    statCardInner: {
        padding: 16, alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.5)',
    },
    statNumber: { fontSize: 24, fontWeight: '700', color: colors.text.primary },
    statLabel: { fontSize: 12, color: colors.text.muted, marginTop: 4 },
    addButton: { marginBottom: 24 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text.primary, marginBottom: 16 },
    employeeCard: {
        borderRadius: borderRadius.xl, overflow: 'hidden', marginBottom: 12,
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)',
    },
    employeeInner: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        padding: 16, backgroundColor: 'rgba(255,255,255,0.5)',
    },
    employeeLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
    avatarContainer: { marginRight: 12 },
    avatar: { width: 50, height: 50, borderRadius: 16 },
    avatarPlaceholder: { width: 50, height: 50, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
    avatarText: { fontSize: 20, fontWeight: '700', color: colors.text.inverse },
    employeeInfo: { flex: 1 },
    employeeName: { fontSize: 16, fontWeight: '600', color: colors.text.primary },
    employeeDept: { fontSize: 13, color: colors.text.muted, marginBottom: 4 },
    employeeActions: { flexDirection: 'row', gap: 8 },
    editBtn: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: colors.primary[50], alignItems: 'center', justifyContent: 'center',
    },
    removeBtn: {
        width: 36, height: 36, borderRadius: 10,
        backgroundColor: '#fef2f2', alignItems: 'center', justifyContent: 'center',
    },
    modalOverlay: {
        flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
        alignItems: 'center', justifyContent: 'center', padding: 20,
    },
    modalContent: {
        width: '100%', borderRadius: borderRadius.xl, overflow: 'hidden',
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.6)',
    },
    modalInner: { padding: 24, backgroundColor: 'rgba(255,255,255,0.9)' },
    modalTitle: { fontSize: 20, fontWeight: '700', color: colors.text.primary, marginBottom: 20, textAlign: 'center' },
    inputLabel: { fontSize: 14, fontWeight: '600', color: colors.text.secondary, marginBottom: 6 },
    input: {
        backgroundColor: 'rgba(255,255,255,0.8)', borderRadius: borderRadius.lg, padding: 14,
        fontSize: 16, color: colors.text.primary, marginBottom: 16,
        borderWidth: 1, borderColor: 'rgba(0,0,0,0.1)',
    },
    rolesScroll: { marginBottom: 20 },
    roleChip: {
        paddingHorizontal: 16, paddingVertical: 8, borderRadius: borderRadius.full,
        backgroundColor: 'rgba(0,0,0,0.05)', marginRight: 8,
    },
    roleChipActive: { backgroundColor: colors.primary[500] },
    roleChipText: { fontSize: 12, fontWeight: '600', color: colors.text.secondary },
    roleChipTextActive: { color: colors.text.inverse },
    modalActions: { flexDirection: 'row', gap: 12 },
});

export default EmployeeManagementScreen;
