import React, { useEffect } from 'react';
import { X, ExternalLink, Play } from 'lucide-react';

const MediaModal = ({ isOpen, onClose, media }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !media) return null;

  const isVideo = !!media.videoUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl transition-transform duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-zinc-900/80 hover:bg-red-600 text-white p-2.5 rounded-full border border-zinc-700 transition-colors focus:outline-none"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Media Container */}
        <div className="relative bg-black flex items-center justify-center min-h-[300px] max-h-[75vh] overflow-hidden">
          {isVideo ? (
            <video
              src={media.videoUrl}
              poster={media.poster || media.image}
              controls
              autoPlay
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
          ) : (
            <img
              src={media.image || media.poster}
              alt={media.title || 'Portfolio Image'}
              decoding="async"
              className="max-h-[75vh] w-auto max-w-full object-contain"
            />
          )}
        </div>

        {/* Modal Info Footer */}
        <div className="p-6 bg-zinc-950 border-t border-zinc-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-bold text-red-500 uppercase tracking-wider mb-1">
              {media.category || 'Trinetra Digital Creation'}
            </div>
            <h3 className="text-xl font-bold text-white">
              {media.title || 'Design Showcase'}
            </h3>
            {media.description && (
              <p className="text-xs text-zinc-400 mt-1 max-w-2xl">
                {media.description}
              </p>
            )}
          </div>

          <a
            href={`https://wa.me/918815682380?text=Hi%20Trinetra%20Digital,%20I%20want%20a%20design%20similar%20to:%20${encodeURIComponent(media.title || 'Portfolio Item')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-red-600/30 whitespace-nowrap transition-colors"
          >
            <span>Order Similar Design</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default MediaModal;
