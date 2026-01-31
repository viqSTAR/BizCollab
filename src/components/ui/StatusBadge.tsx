import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { roleBadgeColors, borderRadius } from '../../styles/theme';

export type RoleType = 'owner' | 'ceo' | 'cfo' | 'cto' | 'manager' | 'lead' | 'employee';

interface StatusBadgeProps {
    role: RoleType;
    size?: 'small' | 'medium' | 'large';
}

const roleLabels: Record<RoleType, string> = {
    owner: 'Owner',
    ceo: 'CEO',
    cfo: 'CFO',
    cto: 'CTO',
    manager: 'Manager',
    lead: 'Lead',
    employee: 'Employee',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ role, size = 'medium' }) => {
    const roleStyle = roleBadgeColors[role] || roleBadgeColors.employee;

    const getSizeStyles = () => {
        switch (size) {
            case 'small':
                return { paddingHorizontal: 8, paddingVertical: 2, fontSize: 10 };
            case 'large':
                return { paddingHorizontal: 16, paddingVertical: 6, fontSize: 14 };
            default:
                return { paddingHorizontal: 12, paddingVertical: 4, fontSize: 12 };
        }
    };

    const sizeStyles = getSizeStyles();

    return (
        <View
            style={[
                styles.badge,
                {
                    backgroundColor: roleStyle.bg,
                    borderColor: roleStyle.border,
                    paddingHorizontal: sizeStyles.paddingHorizontal,
                    paddingVertical: sizeStyles.paddingVertical,
                },
            ]}
        >
            <Text
                style={[
                    styles.text,
                    {
                        color: roleStyle.text,
                        fontSize: sizeStyles.fontSize,
                    },
                ]}
            >
                {roleLabels[role]}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    badge: {
        borderRadius: borderRadius.full,
        borderWidth: 1,
        alignSelf: 'flex-start',
    },
    text: {
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
});

export default StatusBadge;
