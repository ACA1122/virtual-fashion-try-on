import React from 'react';

interface ResultModalProps {
  imageUrl: string;
  onClose: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({ imageUrl, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4 transition-opacity duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Full size image view"
    >
      <div 
        className="relative max-w-4xl max-h-[90vh] animate-fade-in-up" 
        onClick={(e) => e.stopPropagation()} // Prevents modal from closing when clicking on the image
      >
        <img src={imageUrl} alt="Full size result" className="block max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" />
        <button
          onClick={onClose}
          className="absolute -top-3 -right-3 bg-white text-gray-900 rounded-full h-9 w-9 flex items-center justify-center text-2xl font-bold shadow-lg hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
          aria-label="Close"
        >
          &times;
        </button>
      </div>
       <style>{`
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};