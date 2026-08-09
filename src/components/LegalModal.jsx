import React, { useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';

const LegalModal = ({ isOpen, onClose, type }) => {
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

  if (!isOpen) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full bg-zinc-950 border border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white p-2 rounded-full hover:bg-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4 text-red-500">
          <ShieldCheck className="w-6 h-6" />
          <h3 className="text-xl font-bold text-white">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h3>
        </div>

        <div className="text-xs sm:text-sm text-zinc-300 space-y-4 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                At <strong>Trinetra Digital India</strong>, we respect your privacy and are committed to protecting personal information provided to us.
              </p>
              <h4 className="font-bold text-white text-base mt-2">Information We Collect</h4>
              <p>
                We collect information provided directly by clients when inquiring about design services, including name, phone number, email address, and design requirements.
              </p>
              <h4 className="font-bold text-white text-base mt-2">Use of Information</h4>
              <p>
                Your contact information is used strictly to communicate regarding project requirements, deliver design proofs, send invoices, and provide client support. We do not sell or share data with third parties.
              </p>
            </>
          ) : (
            <>
              <p>
                By commissioning design services from <strong>Trinetra Digital India</strong>, clients agree to the following terms:
              </p>
              <h4 className="font-bold text-white text-base mt-2">Design Approvals & Revisions</h4>
              <p>
                Final proofs must be reviewed carefully prior to flex printing or final distribution. Revisions will be made as per selected package scope.
              </p>
              <h4 className="font-bold text-white text-base mt-2">Intellectual Property Rights</h4>
              <p>
                Upon full payment completion, clients receive commercial rights for delivered final graphics and assets.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-zinc-800 text-right">
          <button
            onClick={onClose}
            className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
