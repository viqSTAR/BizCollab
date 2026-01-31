import React, { createContext, useContext, useState, ReactNode } from 'react';
import { mockOrganizations, Organization, Employee, Collaboration } from '../data/mockOrgs';
import { RoleType } from '../components/ui/StatusBadge';

interface OrgsContextType {
    organizations: Organization[];
    addOrganization: (org: Omit<Organization, 'id' | 'createdAt'>) => Organization;
    updateOrganization: (id: string, updates: Partial<Organization>) => void;
    deleteOrganization: (id: string) => void;
    getOrgById: (id: string) => Organization | undefined;
    getOrgsByUserId: (userId: string) => Organization[];
    addEmployee: (orgId: string, employee: Employee) => void;
    removeEmployee: (orgId: string, userId: string) => void;
    updateEmployee: (orgId: string, userId: string, updates: Partial<Employee>) => void;
}

const OrgsContext = createContext<OrgsContextType | undefined>(undefined);

export const OrgsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [organizations, setOrganizations] = useState<Organization[]>(mockOrganizations);

    const addOrganization = (orgData: Omit<Organization, 'id' | 'createdAt'>): Organization => {
        const newOrg: Organization = {
            ...orgData,
            id: `org-${Date.now()}`,
            createdAt: new Date().toISOString().split('T')[0],
        };
        setOrganizations(prev => [...prev, newOrg]);
        return newOrg;
    };

    const updateOrganization = (id: string, updates: Partial<Organization>) => {
        setOrganizations(prev =>
            prev.map(org => (org.id === id ? { ...org, ...updates } : org))
        );
    };

    const deleteOrganization = (id: string) => {
        setOrganizations(prev => prev.filter(org => org.id !== id));
    };

    const getOrgById = (id: string): Organization | undefined => {
        return organizations.find(org => org.id === id);
    };

    const getOrgsByUserId = (userId: string): Organization[] => {
        return organizations.filter(org =>
            org.employees.some(emp => emp.userId === userId)
        );
    };

    const addEmployee = (orgId: string, employee: Employee) => {
        setOrganizations(prev =>
            prev.map(org =>
                org.id === orgId
                    ? {
                        ...org,
                        employees: [...org.employees, employee],
                        memberCount: org.memberCount + 1,
                    }
                    : org
            )
        );
    };

    const removeEmployee = (orgId: string, userId: string) => {
        setOrganizations(prev =>
            prev.map(org =>
                org.id === orgId
                    ? {
                        ...org,
                        employees: org.employees.filter(e => e.userId !== userId),
                        memberCount: Math.max(0, org.memberCount - 1),
                    }
                    : org
            )
        );
    };

    const updateEmployee = (orgId: string, userId: string, updates: Partial<Employee>) => {
        setOrganizations(prev =>
            prev.map(org =>
                org.id === orgId
                    ? {
                        ...org,
                        employees: org.employees.map(e =>
                            e.userId === userId ? { ...e, ...updates } : e
                        ),
                    }
                    : org
            )
        );
    };

    return (
        <OrgsContext.Provider
            value={{
                organizations,
                addOrganization,
                updateOrganization,
                deleteOrganization,
                getOrgById,
                getOrgsByUserId,
                addEmployee,
                removeEmployee,
                updateEmployee,
            }}
        >
            {children}
        </OrgsContext.Provider>
    );
};

export const useOrgs = (): OrgsContextType => {
    const context = useContext(OrgsContext);
    if (!context) {
        throw new Error('useOrgs must be used within an OrgsProvider');
    }
    return context;
};

export default OrgsContext;
