import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { Spinner } from './components/Spinner';
import { virtualTryOn } from './services/geminiService';
import { ResultModal } from './components/ResultModal';

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<string | null>(null);
  const [topImage, setTopImage] = useState<string | null>(null);
  const [bottomImage, setBottomImage] = useState<string | null>(null);
  const [shoesImage, setShoesImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTryOn = useCallback(async () => {
    if (!personImage || !topImage || !bottomImage) {
      setError("Please upload a person's photo, a top, and a bottom.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResultImage(null);

    try {
      const generatedImage = await virtualTryOn(personImage, topImage, bottomImage, shoesImage);
      setResultImage(generatedImage);
    } catch (e) {
      console.error(e);
      setError("Failed to generate the image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [personImage, topImage, bottomImage, shoesImage]);
  
  const handleDownload = useCallback(() => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = 'virtual-try-on-result.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [resultImage]);

  const canTryOn = personImage && topImage && bottomImage && !isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Virtual Fashion Try-On
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Powered by Gemini NanoBanana
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700">
              <ImageUploader title="1. Your Photo" onImageUpload={setPersonImage} onImageRemove={() => setPersonImage(null)} />
              <ImageUploader title="2. Top" onImageUpload={setTopImage} onImageRemove={() => setTopImage(null)} />
              <ImageUploader title="3. Bottom" onImageUpload={setBottomImage} onImageRemove={() => setBottomImage(null)} />
              <ImageUploader title="4. Shoes" onImageUpload={setShoesImage} onImageRemove={() => setShoesImage(null)} />
          </div>

          {/* Result and Action Section */}
          <div className="flex flex-col gap-6">
            <div className="bg-gray-800/50 p-6 rounded-2xl shadow-lg border border-gray-700 flex-grow flex flex-col items-center justify-center">
              <h2 className="text-2xl font-bold mb-4 text-center">Result</h2>
              <div className="w-full aspect-square bg-gray-900 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-600 overflow-hidden">
                {isLoading && <Spinner />}
                {error && <p className="text-red-400 text-center p-4">{error}</p>}
                {resultImage && !isLoading && !error && (
                  <div 
                    className="w-full h-full relative group cursor-pointer" 
                    onClick={() => setIsModalOpen(true)}
                    role="button"
                    tabIndex={0}
                    aria-label="View larger image"
                  >
                    <img src={resultImage} alt="Generated fashion try-on" className="w-full h-full object-contain" />
                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                        <p className="text-white mt-2 font-semibold">View Full Size</p>
                    </div>
                  </div>
                )}
                {!isLoading && !error && !resultImage && (
                    <div className="text-center text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <p>Your generated image will appear here.</p>
                    </div>
                )}
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <button
                  onClick={handleTryOn}
                  disabled={!canTryOn}
                  className={`w-full text-white font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 ease-in-out transform hover:scale-105
                    ${canTryOn 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg' 
                      : 'bg-gray-600 cursor-not-allowed'}`}
                >
                  {isLoading ? 'Generating...' : 'Virtual Try-On'}
              </button>
              {resultImage && !isLoading && (
                <button
                  onClick={handleDownload}
                  className="w-full text-purple-300 border border-purple-400 font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-purple-400 hover:text-gray-900 flex items-center justify-center"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                  Download Image
                </button>
              )}
            </div>
          </div>
        </main>
        
        {isModalOpen && resultImage && (
            <ResultModal imageUrl={resultImage} onClose={() => setIsModalOpen(false)} />
        )}
      </div>
    </div>
  );
};

export default App;