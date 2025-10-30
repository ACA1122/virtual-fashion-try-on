import React, { useState, useRef, useCallback } from 'react';

interface ImageUploaderProps {
  title: string;
  onImageUpload: (base64: string) => void;
  onImageRemove: () => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ title, onImageUpload, onImageRemove }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        setPreviewUrl(result);
        onImageUpload(result);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveClick = useCallback((e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // Prevent triggering the file input click
    setPreviewUrl(null);
    onImageRemove();
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Reset the file input so the same file can be re-uploaded
    }
  }, [onImageRemove]);

  return (
    <div className="flex flex-col items-center">
      <h3 className="text-lg font-semibold mb-2 text-gray-300">{title}</h3>
      <div
        className="w-full aspect-square bg-gray-700/50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600 hover:border-purple-400 transition-colors duration-300 cursor-pointer overflow-hidden relative group"
        onClick={handleBoxClick}
      >
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
        {previewUrl ? (
          <>
            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
            <button
                onClick={handleRemoveClick}
                className="absolute top-2 right-2 bg-black/60 text-white rounded-full h-7 w-7 flex items-center justify-center text-lg font-bold hover:bg-black/80 transition-colors z-10"
                aria-label="Remove image"
            >
                &times;
            </button>
          </>
        ) : (
          <div className="text-center text-gray-500">
             <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
             </svg>
            <p className="mt-1 text-sm">Click to upload</p>
          </div>
        )}
         <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-white font-bold">{previewUrl ? 'Change Image' : 'Select Image'}</p>
        </div>
      </div>
    </div>
  );
};