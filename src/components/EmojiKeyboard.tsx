import React from 'react';

interface EmojiKeyboardProps {
  onEmojiSelect: (emoji: string) => void;
}

const EmojiKeyboard: React.FC<EmojiKeyboardProps> = ({ onEmojiSelect }) => {
  const emojiCategories = {
    'Smileys': ['😀', '😃', '😄', '😁', '😅', '😂', '🤣', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘'],
    'Gestures': ['👍', '👎', '👌', '🤌', '🤏', '✌️', '🤞', '🤟', '🤘', '🤙', '👈', '👉', '👆', '👇', '☝️', '✋'],
    'Objects': ['📱', '💻', '⌨️', '🖥️', '🖨️', '📞', '📟', '📠', '📺', '📻', '🎵', '🎶', '🎤', '🎧', '📢', '📣'],
    'Hearts': ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖']
  };

  const stickers = [
    '🎉', '🎊', '🎈', '🎁', '🎂', '🍰', '🎯', '🎪', '🎨', '🎭', '🎪', '🎢'
  ];

  return (
    <div className="bg-white border rounded-lg shadow-lg p-4 w-96 max-h-80 overflow-y-auto">
      <div className="mb-4">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Emojis</h3>
        {Object.entries(emojiCategories).map(([category, emojis]) => (
          <div key={category} className="mb-3">
            <p className="text-xs text-gray-500 mb-1">{category}</p>
            <div className="grid grid-cols-8 gap-1">
              {emojis.map((emoji, index) => (
                <button
                  key={index}
                  onClick={() => onEmojiSelect(emoji)}
                  className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded text-lg"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <div className="border-t pt-3">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Stickers</h3>
        <div className="grid grid-cols-6 gap-1">
          {stickers.map((sticker, index) => (
            <button
              key={index}
              onClick={() => onEmojiSelect(sticker)}
              className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 rounded text-xl"
            >
              {sticker}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmojiKeyboard;