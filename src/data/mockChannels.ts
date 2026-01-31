export interface Message {
    id: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    content: string;
    timestamp: string;
    postedAt: Date;
}

export interface Channel {
    id: string;
    orgId: string;
    name: string;
    type: 'application' | 'collab' | 'announcements' | 'general' | 'private';
    description: string;
    isLocked: boolean;
    allowedRoles?: string[];
    messages: Message[];
    unreadCount: number;
}

export interface Group {
    id: string;
    orgId: string;
    name: string;
    channels: Channel[];
}

export const mockChannels: Channel[] = [
    // Creative Canvas Studio Channels
    {
        id: 'ch-1-1',
        orgId: 'org-1',
        name: '📢 Announcements',
        type: 'announcements',
        description: 'Important updates and announcements from leadership',
        isLocked: true,
        allowedRoles: ['owner', 'ceo', 'cfo', 'cto', 'manager'],
        messages: [
            {
                id: 'msg-1',
                userId: 'user-1',
                userName: 'John Anderson',
                userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
                content: 'Reminder: All-hands meeting tomorrow at 10 AM. We\'ll be discussing the new collaboration with Artisan Furniture Co.',
                timestamp: '2 hours ago',
                postedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
            },
            {
                id: 'msg-2',
                userId: 'user-1',
                userName: 'John Anderson',
                userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
                content: 'Welcome our new CFO, Emily Watson! She brings 8 years of finance experience from top creative agencies.',
                timestamp: '1 day ago',
                postedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
            },
        ],
        unreadCount: 2,
    },
    {
        id: 'ch-1-2',
        orgId: 'org-1',
        name: '💬 General',
        type: 'general',
        description: 'General discussion and team chat',
        isLocked: false,
        messages: [
            {
                id: 'msg-3',
                userId: 'user-3',
                userName: 'Mike Rodriguez',
                userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
                content: 'Has anyone seen the new shipment of canvas? We\'re running low in storage.',
                timestamp: '30 minutes ago',
                postedAt: new Date(Date.now() - 30 * 60 * 1000),
            },
            {
                id: 'msg-4',
                userId: 'user-4',
                userName: 'Emily Watson',
                userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
                content: 'It should arrive tomorrow morning. I\'ve confirmed with the supplier.',
                timestamp: '20 minutes ago',
                postedAt: new Date(Date.now() - 20 * 60 * 1000),
            },
        ],
        unreadCount: 0,
    },
    {
        id: 'ch-1-3',
        orgId: 'org-1',
        name: '🤝 Collaborations',
        type: 'collab',
        description: 'Discussion about partner collaborations',
        isLocked: false,
        messages: [
            {
                id: 'msg-5',
                userId: 'user-1',
                userName: 'John Anderson',
                userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
                content: 'The Artisan Furniture team loved our initial sketches! They want to proceed with the full collection.',
                timestamp: '4 hours ago',
                postedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
            },
        ],
        unreadCount: 1,
    },
    {
        id: 'ch-1-4',
        orgId: 'org-1',
        name: '📝 Applications',
        type: 'application',
        description: 'Job applications and hiring discussions',
        isLocked: true,
        allowedRoles: ['owner', 'ceo', 'manager'],
        messages: [
            {
                id: 'msg-6',
                userId: 'user-3',
                userName: 'Mike Rodriguez',
                userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
                content: 'We have 3 strong candidates for the junior artist position. Scheduling interviews for next week.',
                timestamp: '1 day ago',
                postedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
            },
        ],
        unreadCount: 0,
    },

    // Artisan Furniture Co. Channels
    {
        id: 'ch-2-1',
        orgId: 'org-2',
        name: '📢 Announcements',
        type: 'announcements',
        description: 'Important company updates',
        isLocked: true,
        allowedRoles: ['owner', 'ceo', 'cfo', 'cto', 'manager'],
        messages: [
            {
                id: 'msg-7',
                userId: 'user-1',
                userName: 'John Anderson',
                userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
                content: 'Q3 results are in! We\'ve exceeded targets by 15%. Great work team!',
                timestamp: '3 days ago',
                postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
            },
        ],
        unreadCount: 0,
    },
    {
        id: 'ch-2-2',
        orgId: 'org-2',
        name: '💬 General',
        type: 'general',
        description: 'Team discussions',
        isLocked: false,
        messages: [],
        unreadCount: 0,
    },
    {
        id: 'ch-2-3',
        orgId: 'org-2',
        name: '🤝 Collaborations',
        type: 'collab',
        description: 'Partner updates and coordination',
        isLocked: false,
        messages: [],
        unreadCount: 0,
    },

    // Pixel Perfect Agency Channels
    {
        id: 'ch-3-1',
        orgId: 'org-3',
        name: '📢 Announcements',
        type: 'announcements',
        description: 'Agency announcements',
        isLocked: true,
        allowedRoles: ['owner', 'ceo', 'manager'],
        messages: [
            {
                id: 'msg-8',
                userId: 'user-2',
                userName: 'Sarah Chen',
                userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
                content: 'New client onboarded: TechStart Inc. This is a major win for our B2B division!',
                timestamp: '1 week ago',
                postedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
            },
        ],
        unreadCount: 0,
    },
    {
        id: 'ch-3-2',
        orgId: 'org-3',
        name: '💬 General',
        type: 'general',
        description: 'Team chat',
        isLocked: false,
        messages: [],
        unreadCount: 0,
    },
];

export const getChannelsByOrgId = (orgId: string): Channel[] => {
    return mockChannels.filter((channel) => channel.orgId === orgId);
};

export const getChannelById = (channelId: string): Channel | undefined => {
    return mockChannels.find((channel) => channel.id === channelId);
};

export const canAccessChannel = (channel: Channel, userRole: string): boolean => {
    if (!channel.isLocked) return true;
    if (!channel.allowedRoles) return true;
    return channel.allowedRoles.includes(userRole);
};
