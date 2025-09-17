export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: Date;
  tags: string[];
  orderId?: string;
}

export interface Message {
  id: string;
  content: string;
  type: 'text' | 'voice' | 'file' | 'sticker';
  timestamp: Date;
  sender: 'me' | 'contact';
  status: 'sent' | 'delivered' | 'read';
  fileName?: string;
  fileSize?: string;
  duration?: string;
}

export interface Chat {
  id: string;
  contact: Contact;
  lastMessage: string;
  timestamp: Date;
  unreadCount: number;
  isGroup: boolean;
  isFavorite: boolean;
  isPinned: boolean;
}

export interface Reel {
  id: string;
  title: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  views: number;
}