import { Contact, Chat, Message, Reel } from '../types';

export const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    phone: '+1 234 567 8900',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    isOnline: true,
    tags: ['Premium Customer', 'Repeat Buyer'],
    orderId: 'ORD-2024-001'
  },
  {
    id: '2',
    name: 'Mike Chen',
    phone: '+1 234 567 8901',
    avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400',
    isOnline: false,
    lastSeen: new Date('2024-01-15T10:30:00'),
    tags: ['New Customer'],
    orderId: 'ORD-2024-002'
  },
  {
    id: '3',
    name: 'Emma Wilson',
    phone: '+1 234 567 8902',
    avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=400',
    isOnline: true,
    tags: ['VIP', 'Bulk Orders'],
    orderId: 'ORD-2024-003'
  },
  {
    id: '4',
    name: 'David Brown',
    phone: '+1 234 567 8903',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
    isOnline: false,
    lastSeen: new Date('2024-01-15T08:15:00'),
    tags: ['Regular Customer'],
    orderId: 'ORD-2024-004'
  },
  {
    id: '5',
    name: 'Lisa Garcia',
    phone: '+1 234 567 8904',
    avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400',
    isOnline: true,
    tags: ['Influencer', 'Brand Partner'],
    orderId: 'ORD-2024-005'
  }
];

export const mockChats: Chat[] = [
  {
    id: '1',
    contact: mockContacts[0],
    lastMessage: 'Thanks for the quick delivery!',
    timestamp: new Date('2024-01-15T14:30:00'),
    unreadCount: 2,
    isGroup: false,
    isFavorite: true,
    isPinned: true
  },
  {
    id: '2',
    contact: mockContacts[1],
    lastMessage: 'Can you send me the product catalog?',
    timestamp: new Date('2024-01-15T13:45:00'),
    unreadCount: 0,
    isGroup: false,
    isFavorite: false,
    isPinned: false
  },
  {
    id: '3',
    contact: mockContacts[2],
    lastMessage: 'When will the bulk order be ready?',
    timestamp: new Date('2024-01-15T12:15:00'),
    unreadCount: 1,
    isGroup: false,
    isFavorite: true,
    isPinned: false
  },
  {
    id: '4',
    contact: mockContacts[3],
    lastMessage: 'Perfect! I\'ll recommend your service.',
    timestamp: new Date('2024-01-15T11:30:00'),
    unreadCount: 0,
    isGroup: false,
    isFavorite: false,
    isPinned: false
  },
  {
    id: '5',
    contact: mockContacts[4],
    lastMessage: 'Love working with your team!',
    timestamp: new Date('2024-01-15T10:45:00'),
    unreadCount: 3,
    isGroup: false,
    isFavorite: false,
    isPinned: false
  }
];

export const mockMessages: { [chatId: string]: Message[] } = {
  '1': [
    {
      id: '1',
      content: 'Hi! I\'d like to place an order.',
      type: 'text',
      timestamp: new Date('2024-01-15T14:00:00'),
      sender: 'contact',
      status: 'read'
    },
    {
      id: '2',
      content: 'Of course! What can I help you with today?',
      type: 'text',
      timestamp: new Date('2024-01-15T14:01:00'),
      sender: 'me',
      status: 'read'
    },
    {
      id: '3',
      content: 'I need 50 units of your premium product.',
      type: 'text',
      timestamp: new Date('2024-01-15T14:02:00'),
      sender: 'contact',
      status: 'read'
    },
    {
      id: '4',
      content: 'Great! I\'ll prepare a quote for you right away.',
      type: 'text',
      timestamp: new Date('2024-01-15T14:03:00'),
      sender: 'me',
      status: 'read'
    },
    {
      id: '5',
      content: 'Thanks for the quick delivery!',
      type: 'text',
      timestamp: new Date('2024-01-15T14:30:00'),
      sender: 'contact',
      status: 'delivered'
    }
  ],
  '2': [
    {
      id: '6',
      content: 'Hello, I\'m interested in your products.',
      type: 'text',
      timestamp: new Date('2024-01-15T13:30:00'),
      sender: 'contact',
      status: 'read'
    },
    {
      id: '7',
      content: 'Welcome! I\'d be happy to help you.',
      type: 'text',
      timestamp: new Date('2024-01-15T13:31:00'),
      sender: 'me',
      status: 'read'
    },
    {
      id: '8',
      content: 'Can you send me the product catalog?',
      type: 'text',
      timestamp: new Date('2024-01-15T13:45:00'),
      sender: 'contact',
      status: 'delivered'
    }
  ]
};

export const mockReels: Reel[] = [
  {
    id: '1',
    title: 'Product Showcase',
    thumbnail: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    duration: '0:30',
    views: 1250
  },
  {
    id: '2',
    title: 'Behind the Scenes',
    thumbnail: 'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg?auto=compress&cs=tinysrgb&w=400',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    duration: '0:45',
    views: 890
  }
];