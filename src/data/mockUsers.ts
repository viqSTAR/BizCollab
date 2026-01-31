export interface User {
    id: string;
    email: string;
    password: string;
    name: string;
    avatar?: string;
    bio: string;
    role: 'business_owner' | 'employee';
    joinedAt: string;
    organizations: string[];
}

export const mockUsers: User[] = [
    {
        id: 'user-1',
        email: 'john@bizcollab.com',
        password: 'password123',
        name: 'John Anderson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
        bio: 'Serial entrepreneur with 10+ years in the creative industry. Passionate about collaboration and innovation.',
        role: 'business_owner',
        joinedAt: '2024-01-15',
        organizations: ['org-1', 'org-2'],
    },
    {
        id: 'user-2',
        email: 'sarah@bizcollab.com',
        password: 'password123',
        name: 'Sarah Chen',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
        bio: 'Creative director and design strategist. Helping businesses tell their stories through visual design.',
        role: 'business_owner',
        joinedAt: '2024-02-20',
        organizations: ['org-3'],
    },
    {
        id: 'user-3',
        email: 'mike@bizcollab.com',
        password: 'password123',
        name: 'Mike Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
        bio: 'Operations expert focused on efficiency and team building. Love bringing order to creative chaos.',
        role: 'employee',
        joinedAt: '2024-03-10',
        organizations: ['org-1'],
    },
    {
        id: 'user-4',
        email: 'emily@bizcollab.com',
        password: 'password123',
        name: 'Emily Watson',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
        bio: 'Finance professional with expertise in startup growth. Making numbers work for creative businesses.',
        role: 'employee',
        joinedAt: '2024-04-05',
        organizations: ['org-1', 'org-2'],
    },
    {
        id: 'user-5',
        email: 'alex@bizcollab.com',
        password: 'password123',
        name: 'Alex Turner',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
        bio: 'Tech lead and full-stack developer. Building digital solutions for modern businesses.',
        role: 'employee',
        joinedAt: '2024-05-12',
        organizations: ['org-2', 'org-3'],
    },
];

export const findUserByEmail = (email: string): User | undefined => {
    return mockUsers.find((user) => user.email.toLowerCase() === email.toLowerCase());
};

export const validateCredentials = (email: string, password: string): User | null => {
    const user = findUserByEmail(email);
    if (user && user.password === password) {
        return user;
    }
    return null;
};
