import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Heart, MessageCircle, Share, MoreHorizontal } from 'lucide-react';
import { mockReels } from '../data/mockData';

const Reels: React.FC = () => {
  const [currentReelIndex, setCurrentReelIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [likedReels, setLikedReels] = useState<Set<string>>(new Set());

  const currentReel = mockReels[currentReelIndex];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLike = (reelId: string) => {
    setLikedReels(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reelId)) {
        newSet.delete(reelId);
      } else {
        newSet.add(reelId);
      }
      return newSet;
    });
  };

  const handleNextReel = () => {
    setCurrentReelIndex((prev) => (prev + 1) % mockReels.length);
    setIsPlaying(false);
  };

  const handlePreviousReel = () => {
    setCurrentReelIndex((prev) => (prev - 1 + mockReels.length) % mockReels.length);
    setIsPlaying(false);
  };

  return (
    <div className="flex-1 bg-black flex">
      {/* Main Video Area */}
      <div className="flex-1 relative flex items-center justify-center">
        <div className="relative w-full max-w-sm mx-auto bg-gray-900 rounded-lg overflow-hidden">
          {/* Video/Thumbnail */}
          <div 
            className="relative aspect-[9/16] bg-cover bg-center cursor-pointer"
            style={{ backgroundImage: `url(${currentReel.thumbnail})` }}
            onClick={handlePlayPause}
          >
            {/* Play/Pause Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
              {!isPlaying ? (
                <button 
                  onClick={handlePlayPause}
                  className="bg-white bg-opacity-90 p-4 rounded-full hover:bg-opacity-100 transition-colors"
                >
                  <Play className="w-8 h-8 text-gray-900 ml-1" />
                </button>
              ) : (
                <button 
                  onClick={handlePlayPause}
                  className="bg-white bg-opacity-90 p-4 rounded-full hover:bg-opacity-100 transition-colors opacity-0 hover:opacity-100"
                >
                  <Pause className="w-8 h-8 text-gray-900" />
                </button>
              )}
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-4">
              <div className="w-full bg-gray-600 h-1 rounded-full mb-3">
                <div 
                  className={`bg-white h-1 rounded-full transition-all duration-1000 ${
                    isPlaying ? 'w-full' : 'w-0'
                  }`}
                ></div>
              </div>
              
              <div className="flex items-center justify-between text-white text-sm">
                <div>
                  <h3 className="font-semibold">{currentReel.title}</h3>
                  <p className="text-gray-300">{currentReel.views} views</p>
                </div>
                <span>{currentReel.duration}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="absolute top-4 right-4">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="bg-black bg-opacity-50 p-2 rounded-full text-white hover:bg-opacity-70 transition-colors"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          <button
            onClick={handlePreviousReel}
            className="bg-white bg-opacity-20 p-3 rounded-full text-white hover:bg-opacity-30 transition-colors"
            disabled={currentReelIndex === 0}
          >
            ←
          </button>
        </div>
        
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
          <button
            onClick={handleNextReel}
            className="bg-white bg-opacity-20 p-3 rounded-full text-white hover:bg-opacity-30 transition-colors"
            disabled={currentReelIndex === mockReels.length - 1}
          >
            →
          </button>
        </div>
      </div>

      {/* Sidebar Actions */}
      <div className="w-20 flex flex-col items-center justify-center space-y-6 py-8">
        <button
          onClick={() => handleLike(currentReel.id)}
          className={`flex flex-col items-center space-y-2 text-white hover:text-red-400 transition-colors ${
            likedReels.has(currentReel.id) ? 'text-red-400' : ''
          }`}
        >
          <Heart className={`w-8 h-8 ${likedReels.has(currentReel.id) ? 'fill-current' : ''}`} />
          <span className="text-xs">Like</span>
        </button>

        <button className="flex flex-col items-center space-y-2 text-white hover:text-blue-400 transition-colors">
          <MessageCircle className="w-8 h-8" />
          <span className="text-xs">Comment</span>
        </button>

        <button className="flex flex-col items-center space-y-2 text-white hover:text-green-400 transition-colors">
          <Share className="w-8 h-8" />
          <span className="text-xs">Share</span>
        </button>

        <button className="flex flex-col items-center space-y-2 text-white hover:text-gray-400 transition-colors">
          <MoreHorizontal className="w-8 h-8" />
          <span className="text-xs">More</span>
        </button>
      </div>

      {/* Reel Thumbnails */}
      <div className="w-24 bg-gray-900 p-2 overflow-y-auto">
        <h3 className="text-white text-xs font-medium mb-3 text-center">All Reels</h3>
        <div className="space-y-2">
          {mockReels.map((reel, index) => (
            <button
              key={reel.id}
              onClick={() => {
                setCurrentReelIndex(index);
                setIsPlaying(false);
              }}
              className={`w-full aspect-[9/16] rounded bg-cover bg-center relative overflow-hidden ${
                index === currentReelIndex ? 'ring-2 ring-white' : ''
              }`}
              style={{ backgroundImage: `url(${reel.thumbnail})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reels;