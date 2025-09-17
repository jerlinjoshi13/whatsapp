import React, { useState, useEffect } from 'react';
import { PhoneOff, Mic, MicOff, Video, VideoOff, RotateCcw } from 'lucide-react';
import { Contact } from '../types';

interface VideoCallProps {
  contact: Contact;
  onEndCall: () => void;
}

const VideoCall: React.FC<VideoCallProps> = ({ contact, onEndCall }) => {
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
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
    <div className="fixed inset-0 bg-black flex flex-col">
      {/* Main video area */}
      <div className="flex-1 relative">
        {isVideoOn ? (
          <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <img
              src={contact.avatar}
              alt={contact.name}
              className="w-64 h-64 rounded-full object-cover"
            />
          </div>
        ) : (
          <div className="w-full h-full bg-gray-900 flex items-center justify-center">
            <div className="text-center text-white">
              <div className="w-32 h-32 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <VideoOff className="w-16 h-16 text-gray-400" />
              </div>
              <h2 className="text-2xl font-semibold">{contact.name}</h2>
            </div>
          </div>
        )}

        {/* Self video (picture-in-picture) */}
        <div className="absolute top-4 right-4 w-32 h-24 bg-gradient-to-br from-green-600 to-green-800 rounded-lg overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-white text-xs">
            You
          </div>
        </div>

        {/* Call info overlay */}
        <div className="absolute top-4 left-4 text-white">
          <h2 className="text-xl font-semibold">{contact.name}</h2>
          <p className="text-sm opacity-80">
            {isConnected ? formatDuration(duration) : 'Connecting...'}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-black bg-opacity-50 p-6">
        <div className="flex items-center justify-center space-x-6">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`p-4 rounded-full transition-colors ${
              isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-white bg-opacity-20 hover:bg-opacity-30'
            } text-white`}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>

          <button
            onClick={onEndCall}
            className="p-4 bg-red-500 hover:bg-red-600 rounded-full transition-colors text-white"
          >
            <PhoneOff className="w-6 h-6" />
          </button>

          <button
            onClick={() => setIsVideoOn(!isVideoOn)}
            className={`p-4 rounded-full transition-colors ${
              !isVideoOn ? 'bg-red-500 hover:bg-red-600' : 'bg-white bg-opacity-20 hover:bg-opacity-30'
            } text-white`}
          >
            {isVideoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
          </button>

          <button
            className="p-4 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full transition-colors text-white"
          >
            <RotateCcw className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;