import React, { useState, useEffect } from 'react';
import { PhoneOff, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { Contact } from '../types';

interface VoiceCallProps {
  contact: Contact;
  onEndCall: () => void;
}

const VoiceCall: React.FC<VoiceCallProps> = ({ contact, onEndCall }) => {
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Simulate call connection after 3 seconds
    const connectTimer = setTimeout(() => {
      setIsConnected(true);
    }, 3000);

    return () => clearTimeout(connectTimer);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isConnected) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isConnected]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-900 to-green-700 flex flex-col items-center justify-center text-white">
      <div className="text-center mb-8">
        <img
          src={contact.avatar}
          alt={contact.name}
          className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
        />
        <h2 className="text-2xl font-semibold mb-2">{contact.name}</h2>
        <p className="text-lg opacity-80">
          {isConnected ? formatDuration(duration) : 'Calling...'}
        </p>
      </div>

      <div className="flex items-center space-x-6">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`p-4 rounded-full transition-colors ${
            isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-white bg-opacity-20 hover:bg-opacity-30'
          }`}
        >
          {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>

        <button
          onClick={onEndCall}
          className="p-4 bg-red-500 hover:bg-red-600 rounded-full transition-colors"
        >
          <PhoneOff className="w-6 h-6" />
        </button>

        <button
          onClick={() => setIsSpeakerOn(!isSpeakerOn)}
          className={`p-4 rounded-full transition-colors ${
            isSpeakerOn ? 'bg-blue-500 hover:bg-blue-600' : 'bg-white bg-opacity-20 hover:bg-opacity-30'
          }`}
        >
          {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
};

export default VoiceCall;