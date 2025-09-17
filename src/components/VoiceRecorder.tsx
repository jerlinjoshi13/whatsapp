import React, { useState, useEffect } from 'react';
import { Mic, Square, Send, X } from 'lucide-react';

interface VoiceRecorderProps {
  onRecorded: (audioBlob: Blob, duration: string) => void;
  onCancel: () => void;
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onRecorded, onCancel }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRecording) {
      interval = setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRecording]);

  const startRecording = () => {
    // Simulate recording
    setIsRecording(true);
    setDuration(0);
  };

  const stopRecording = () => {
    setIsRecording(false);
    // Simulate audio blob creation
    const blob = new Blob(['audio data'], { type: 'audio/wav' });
    setAudioBlob(blob);
  };

  const sendRecording = () => {
    if (audioBlob) {
      const durationStr = `${Math.floor(duration / 60)}:${(duration % 60).toString().padStart(2, '0')}`;
      onRecorded(audioBlob, durationStr);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    startRecording();
  }, []);

  return (
    <div className="flex items-center space-x-3 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
      <div className="flex items-center space-x-2">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
        <span className="text-sm text-red-600 font-medium">
          {formatDuration(duration)}
        </span>
      </div>
      
      <div className="flex items-center space-x-1">
        {isRecording ? (
          <button
            onClick={stopRecording}
            className="p-2 hover:bg-red-100 rounded-full transition-colors"
          >
            <Square className="w-4 h-4 text-red-600 fill-current" />
          </button>
        ) : (
          <>
            <button
              onClick={sendRecording}
              className="p-2 bg-green-500 hover:bg-green-600 rounded-full transition-colors"
            >
              <Send className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-gray-600" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default VoiceRecorder;