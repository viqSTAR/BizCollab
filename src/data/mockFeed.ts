export interface FeedItem {
    id: string;
    type: 'update' | 'announcement' | 'collaboration' | 'status';
    orgId: string;
    orgName: string;
    orgLogo?: string;
    title: string;
    content: string;
    imageUrl?: string;
    timestamp: string;
    postedAt: Date;
    likes: number;
    comments: number;
}

export const mockFeedItems: FeedItem[] = [
    {
        id: 'feed-1',
        type: 'collaboration',
        orgId: 'org-1',
        orgName: 'Creative Canvas Studio',
        orgLogo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200',
        title: 'New Partnership Announced! 🎉',
        content: 'We\'re thrilled to announce our collaboration with Artisan Furniture Co. to create unique art-infused furniture pieces. This partnership combines our artistic expertise with their craftsmanship excellence.',
        imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
        timestamp: '2 hours ago',
        postedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        likes: 45,
        comments: 12,
    },
    {
        id: 'feed-2',
        type: 'announcement',
        orgId: 'org-3',
        orgName: 'Pixel Perfect Agency',
        orgLogo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200',
        title: 'Q4 Marketing Insights Report',
        content: 'Our latest marketing insights report is now available! Discover the trends that are shaping the creative industry and learn how to leverage them for your business growth.',
        timestamp: '5 hours ago',
        postedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
        likes: 32,
        comments: 8,
    },
    {
        id: 'feed-3',
        type: 'status',
        orgId: 'org-2',
        orgName: 'Artisan Furniture Co.',
        orgLogo: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200',
        title: 'New Collection Drop Next Week',
        content: 'Excited to share that our Spring Collection featuring handcrafted oak dining sets will be launching next week. Each piece is made with sustainably sourced materials.',
        imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
        timestamp: '1 day ago',
        postedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
        likes: 78,
        comments: 23,
    },
    {
        id: 'feed-4',
        type: 'update',
        orgId: 'org-1',
        orgName: 'Creative Canvas Studio',
        orgLogo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200',
        title: 'Studio Expansion Complete',
        content: 'We\'ve officially completed our studio expansion! The new space includes a dedicated sculpture wing and an enhanced lighting system for photography. Can\'t wait to host our next exhibition here.',
        timestamp: '2 days ago',
        postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        likes: 124,
        comments: 34,
    },
    {
        id: 'feed-5',
        type: 'collaboration',
        orgId: 'org-3',
        orgName: 'Pixel Perfect Agency',
        orgLogo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200',
        title: 'Looking for Creative Partners',
        content: 'We\'re expanding our partner network! If your business focuses on photography, design, or event planning, we\'d love to explore collaboration opportunities. Let\'s create something amazing together.',
        timestamp: '3 days ago',
        postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        likes: 56,
        comments: 19,
    },
    {
        id: 'feed-6',
        type: 'announcement',
        orgId: 'org-2',
        orgName: 'Artisan Furniture Co.',
        orgLogo: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200',
        title: 'Hiring: Master Craftsmen Wanted',
        content: 'Join our team of skilled artisans! We\'re looking for experienced woodworkers and furniture designers to help us meet growing demand. Competitive benefits and a creative work environment.',
        timestamp: '4 days ago',
        postedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        likes: 43,
        comments: 15,
    },
    {
        id: 'feed-7',
        type: 'status',
        orgId: 'org-1',
        orgName: 'Creative Canvas Studio',
        orgLogo: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200',
        title: 'Behind the Scenes: New Art Pieces',
        content: 'Sneak peek at our latest commissioned pieces! These abstract canvases will be featured in a tech company\'s new headquarters. Art meets innovation! 🎨',
        imageUrl: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=400',
        timestamp: '5 days ago',
        postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        likes: 89,
        comments: 27,
    },
];

export const getFeedByOrgId = (orgId: string): FeedItem[] => {
    return mockFeedItems.filter((item) => item.orgId === orgId);
};

export const getRecentFeed = (limit?: number): FeedItem[] => {
    const sorted = [...mockFeedItems].sort(
        (a, b) => b.postedAt.getTime() - a.postedAt.getTime()
    );
    return limit ? sorted.slice(0, limit) : sorted;
};
