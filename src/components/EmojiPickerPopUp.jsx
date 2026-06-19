import EmojiPicker from "emoji-picker-react";
import { ImageIcon, X } from "lucide-react";
import { useState } from "react";

const EmojiPickerPopUp = ({ icon, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleEmojiClick = (emojiData) => {
    onSelect(emojiData.imageUrl || emojiData.emoji);
    setIsOpen(false);
  };

  return (
    <div className="flex flex-col md:flex-row items-start gap-5 mb-6">
      {/* Trigger */}
      <div
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-4 cursor-pointer"
      >
        <div className="w-12 h-12 flex items-center justify-center text-2xl bg-purple-50 text-[#203239] rounded-lg overflow-hidden">
          {icon ? (
            <img src={icon} alt="Icon" className="w-full h-full object-cover" />
          ) : (
            <ImageIcon />
          )}
        </div>

        <p className="text-sm font-medium text-gray-700">
          {icon ? "Change Icon" : "Pick Icon"}
        </p>
      </div>

      {/* Emoji Picker */}
      {isOpen && (
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-7 h-7 flex items-center justify-center bg-white border border-gray-200 rounded-full absolute -top-2 -right-2 z-10 cursor-pointer shadow"
          >
            <X size={16} />
          </button>

          <EmojiPicker
            open={isOpen}
            onEmojiClick={handleEmojiClick}
          />
        </div>
      )}


    </div>
  );
};

export default EmojiPickerPopUp;