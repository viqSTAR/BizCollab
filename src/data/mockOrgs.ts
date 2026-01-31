import { RoleType } from '../components/ui/StatusBadge';

export interface Employee {
    userId: string;
    name: string;
    avatar?: string;
    role: RoleType;
    department: string;
    joinedAt: string;
}

export interface Collaboration {
    partnerId: string;
    partnerName: string;
    type: 'active' | 'pending' | 'completed';
    description: string;
    startedAt: string;
}

export interface Organization {
    id: string;
    name: string;
    logo?: string;
    category: string;
    description: string;
    ownerId: string;
    employees: Employee[];
    collaborations: Collaboration[];
    memberCount: number;
    createdAt: string;
    status: 'active' | 'growing' | 'established';
}

export const orgCategories = [
    'Art Studio',
    'Furniture Design',
    'Tech Startup',
    'Marketing Agency',
    'Photography',
    'Architecture',
    'Music Production',
    'Fashion Design',
    'Food & Catering',
    'Event Planning',
    'Consulting',
    'Other',
];

export const mockOrganizations: Organization[] = [
    {
        id: 'org-1',
        name: 'Creative Canvas Studio',
        logo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200',
        category: 'Art Studio',
        description: 'A premier art studio specializing in contemporary paintings, sculptures, and custom art installations for businesses and collectors.',
        ownerId: 'user-1',
        employees: [
            {
                userId: 'user-1',
                name: 'John Anderson',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
                role: 'owner',
                department: 'Executive',
                joinedAt: '2024-01-15',
            },
            {
                userId: 'user-3',
                name: 'Mike Rodriguez',
                avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
                role: 'manager',
                department: 'Operations',
                joinedAt: '2024-03-10',
            },
            {
                userId: 'user-4',
                name: 'Emily Watson',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
                role: 'cfo',
                department: 'Finance',
                joinedAt: '2024-04-05',
            },
        ],
        collaborations: [
            {
                partnerId: 'org-2',
                partnerName: 'Artisan Furniture Co.',
                type: 'active',
                description: 'Creating custom art pieces for luxury furniture collections',
                startedAt: '2024-06-01',
            },
        ],
        memberCount: 12,
        createdAt: '2024-01-15',
        status: 'established',
    },
    {
        id: 'org-2',
        name: 'Artisan Furniture Co.',
        logo: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200',
        category: 'Furniture Design',
        description: 'Handcrafted luxury furniture combining traditional craftsmanship with modern design aesthetics.',
        ownerId: 'user-1',
        employees: [
            {
                userId: 'user-1',
                name: 'John Anderson',
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
                role: 'owner',
                department: 'Executive',
                joinedAt: '2024-02-01',
            },
            {
                userId: 'user-4',
                name: 'Emily Watson',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
                role: 'cfo',
                department: 'Finance',
                joinedAt: '2024-04-05',
            },
            {
                userId: 'user-5',
                name: 'Alex Turner',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
                role: 'cto',
                department: 'Technology',
                joinedAt: '2024-05-12',
            },
        ],
        collaborations: [
            {
                partnerId: 'org-1',
                partnerName: 'Creative Canvas Studio',
                type: 'active',
                description: 'Integrating custom art into furniture pieces',
                startedAt: '2024-06-01',
            },
            {
                partnerId: 'org-3',
                partnerName: 'Pixel Perfect Agency',
                type: 'pending',
                description: 'Brand redesign and marketing collaboration',
                startedAt: '2024-08-15',
            },
        ],
        memberCount: 8,
        createdAt: '2024-02-01',
        status: 'growing',
    },
    {
        id: 'org-3',
        name: 'Pixel Perfect Agency',
        logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200',
        category: 'Marketing Agency',
        description: 'Full-service digital marketing agency helping creative businesses reach their audience through innovative campaigns.',
        ownerId: 'user-2',
        employees: [
            {
                userId: 'user-2',
                name: 'Sarah Chen',
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
                role: 'ceo',
                department: 'Executive',
                joinedAt: '2024-02-20',
            },
            {
                userId: 'user-5',
                name: 'Alex Turner',
                avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
                role: 'lead',
                department: 'Development',
                joinedAt: '2024-05-12',
            },
        ],
        collaborations: [
            {
                partnerId: 'org-2',
                partnerName: 'Artisan Furniture Co.',
                type: 'pending',
                description: 'Brand redesign and marketing collaboration',
                startedAt: '2024-08-15',
            },
        ],
        memberCount: 15,
        createdAt: '2024-02-20',
        status: 'active',
    },
];

export const getOrgById = (id: string): Organization | undefined => {
    return mockOrganizations.find((org) => org.id === id);
};

export const getOrgsByUserId = (userId: string): Organization[] => {
    return mockOrganizations.filter((org) =>
        org.employees.some((emp) => emp.userId === userId)
    );
};

export const getActiveCollaborations = (): Collaboration[] => {
    const allCollabs: Collaboration[] = [];
    mockOrganizations.forEach((org) => {
        org.collaborations.forEach((collab) => {
            if (collab.type === 'active') {
                allCollabs.push(collab);
            }
        });
    });
    return allCollabs;
};
