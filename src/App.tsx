import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatList from './components/ChatList';
import ChatWindow from './components/ChatWindow';
import CustomerInfo from './components/CustomerInfo';
import Settings from './components/Settings';
import Profile from './components/Profile';
import VoiceCall from './components/VoiceCall';
import VideoCall from './components/VideoCall';
import Reels from './components/Reels';
import { mockContacts, mockChats, mockMessages } from './data/mockData';
import { Contact, Chat, Message } from './types';

function App() {
  const [currentView, setCurrentView] = useState<'inbox' | 'settings' | 'profile' | 'reels'>('inbox');
  const [selectedChat, setSelectedChat] = useState<string | null>('1');
  const [selectedContact, setSelectedContact] = useState<Contact | null>(mockContacts[0]);
  const [showCustomerInfo, setShowCustomerInfo] = useState(true);
  const [activeCall, setActiveCall] = useState<{ type: 'voice' | 'video'; contact: Contact } | null>(null);
  const [chatFilter, setChatFilter] = useState<'all' | 'unread' | 'favorites' | 'groups'>('all');
  const [messages, setMessages] = useState<{ [chatId: string]: Message[] }>(mockMessages);
  const [chats, setChats] = useState<Chat[]>(mockChats);

  const handleSendMessage = (chatId: string, content: string, type: 'text' | 'voice' | 'file' | 'sticker' = 'text') => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content,
      type,
      timestamp: new Date(),
      sender: 'me',
      status: 'sent'
    };

    setMessages(prev => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), newMessage]
    }));

    // Update chat's last message
    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { ...chat, lastMessage: content, timestamp: new Date() }
        : chat
    ));

    // Simulate reply after 2-5 seconds
    setTimeout(() => {
      const replyMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: getRandomReply(content, type),
        type: 'text',
        timestamp: new Date(),
        sender: 'contact',
        status: 'delivered'
      };

      setMessages(prev => ({
        ...prev,
        [chatId]: [...(prev[chatId] || []), replyMessage]
      }));

      setChats(prev => prev.map(chat => 
        chat.id === chatId 
          ? { ...chat, lastMessage: replyMessage.content, timestamp: new Date() }
          : chat
      ));
    }, Math.random() * 3000 + 2000);
  };

  const getRandomReply = (originalMessage: string, type: string) => {
    const replies = [
      "Thanks for your message!",
      "I'll get back to you shortly.",
      "That sounds great!",
      "Let me check and respond.",
      "Perfect, thanks!",
      "Got it, will update you soon.",
      "Thanks for sharing that.",
      "Understood, working on it!"
    ];

    if (type === 'voice') {
      return "Thanks for the voice message! I'll listen and respond.";
    }
    if (type === 'file') {
      return "Got the file, thanks for sharing!";
    }
    if (type === 'sticker') {
      return "😊 Nice sticker!";
    }

    return replies[Math.floor(Math.random() * replies.length)];
  };

  const handleCall = (contact: Contact, type: 'voice' | 'video') => {
    setActiveCall({ type, contact });
  };

  const handleEndCall = () => {
    setActiveCall(null);
  };

  const filteredChats = chats.filter(chat => {
    switch (chatFilter) {
      case 'unread':
        return chat.unreadCount > 0;
      case 'favorites':
        return chat.isFavorite;
      case 'groups':
        return chat.isGroup;
      default:
        return true;
    }
  });

  if (activeCall) {
    return activeCall.type === 'voice' 
      ? <VoiceCall contact={activeCall.contact} onEndCall={handleEndCall} />
      : <VideoCall contact={activeCall.contact} onEndCall={handleEndCall} />;
  }

  return (
    <div className="h-screen bg-gray-100 flex">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView}
        onShowReels={() => setCurrentView('reels')}
      />
      
      {currentView === 'inbox' && (
        <>
          <ChatList 
            chats={filteredChats}
            selectedChatId={selectedChat}
            onChatSelect={setSelectedChat}
            onContactSelect={setSelectedContact}
            chatFilter={chatFilter}
            onFilterChange={setChatFilter}
          />
          
          <ChatWindow 
            chat={selectedChat ? chats.find(c => c.id === selectedChat) : null}
            messages={selectedChat ? messages[selectedChat] || [] : []}
            onSendMessage={handleSendMessage}
            onToggleCustomerInfo={() => setShowCustomerInfo(!showCustomerInfo)}
            onCall={handleCall}
          />
          
          {showCustomerInfo && selectedContact && (
            <CustomerInfo contact={selectedContact} />
          )}
        </>
      )}
      
      {currentView === 'settings' && (
        <Settings />
      )}
      
      {currentView === 'profile' && (
        <Profile />
      )}
      
      {currentView === 'reels' && (
        <Reels />
      )}
    </div>
  );
}

export default App;