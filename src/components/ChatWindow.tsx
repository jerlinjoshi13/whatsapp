import React, { useState, useRef } from 'react';
import { Phone, Video, MoreVertical, Paperclip, Mic, Send, Smile } from 'lucide-react';
import { Chat, Message, Contact } from '../types';
import EmojiKeyboard from './EmojiKeyboard';
import FileUpload from './FileUpload';
import VoiceRecorder from './VoiceRecorder';

interface ChatWindowProps {
  chat: Chat | null;
  messages: Message[];
  onSendMessage: (chatId: string, content: string, type?: 'text' | 'voice' | 'file' | 'sticker') => void;
  onToggleCustomerInfo: () => void;
  onCall: (contact: Contact, type: 'voice' | 'video') => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  chat,
  messages,
  onSendMessage,
  onToggleCustomerInfo,
  onCall
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showEmojiKeyboard, setShowEmojiKeyboard] = useState(false);
  const [showFileUpload, setShowFileUpload] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!chat) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-500">
          <h3 className="text-lg font-medium mb-2">Select a chat to start messaging</h3>
          <p>Choose from your existing conversations or start a new one.</p>
        </div>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      onSendMessage(chat.id, inputValue.trim());
      setInputValue('');
      setShowEmojiKeyboard(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setInputValue(prev => prev + emoji);
  };

  const handleFileSelect = (file: File) => {
    const fileName = file.name;
    const fileSize = (file.size / 1024).toFixed(2) + ' KB';
    onSendMessage(chat.id, `📎 ${fileName} (${fileSize})`, 'file');
    setShowFileUpload(false);
  };

  const handleVoiceRecorded = (audioBlob: Blob, duration: string) => {
    onSendMessage(chat.id, `🎤 Voice message (${duration})`, 'voice');
    setIsRecording(false);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit', 
      hour12: true 
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={chat.contact.avatar}
              alt={chat.contact.name}
              className="w-10 h-10 rounded-full object-cover cursor-pointer"
              onClick={onToggleCustomerInfo}
            />
            <div>
              <h2 className="font-medium text-gray-900">{chat.contact.name}</h2>
              <p className="text-sm text-gray-500">
                {chat.contact.isOnline ? 'Online' : 'Last seen recently'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => onCall(chat.contact, 'voice')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Phone className="w-5 h-5 text-gray-600" />
            </button>
            <button 
              onClick={() => onCall(chat.contact, 'video')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Video className="w-5 h-5 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.sender === 'me'
                  ? 'bg-green-500 text-white'
                  : 'bg-white text-gray-900 border'
              }`}
            >
              <p className="break-words">{message.content}</p>
              <div className="flex items-center justify-end space-x-1 mt-1">
                <span className={`text-xs ${
                  message.sender === 'me' ? 'text-green-100' : 'text-gray-500'
                }`}>
                  {formatTime(message.timestamp)}
                </span>
                {message.sender === 'me' && (
                  <div className={`text-xs ${
                    message.status === 'read' ? 'text-blue-200' : 'text-green-100'
                  }`}>
                    ✓✓
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t px-6 py-4">
        <div className="flex items-end space-x-3">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowFileUpload(!showFileUpload)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Paperclip className="w-5 h-5 text-gray-600" />
            </button>
            
            <button
              onClick={() => setShowEmojiKeyboard(!showEmojiKeyboard)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <Smile className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          
          <div className="flex-1 relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type a message..."
              className="w-full px-4 py-2 border rounded-full resize-none outline-none focus:ring-2 focus:ring-green-500 max-h-32"
              rows={1}
            />
            
            {showEmojiKeyboard && (
              <div className="absolute bottom-full mb-2 left-0 right-0">
                <EmojiKeyboard onEmojiSelect={handleEmojiSelect} />
              </div>
            )}
            
            {showFileUpload && (
              <div className="absolute bottom-full mb-2 left-0">
                <FileUpload onFileSelect={handleFileSelect} />
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-2">
            {!isRecording ? (
              <button
                onClick={() => setIsRecording(true)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Mic className="w-5 h-5 text-gray-600" />
              </button>
            ) : (
              <VoiceRecorder 
                onRecorded={handleVoiceRecorded}
                onCancel={() => setIsRecording(false)}
              />
            )}
            
            <button
              onClick={handleSendMessage}
              className="p-2 bg-green-500 hover:bg-green-600 rounded-full transition-colors"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;