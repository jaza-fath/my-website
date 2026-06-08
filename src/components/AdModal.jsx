import { useState, useEffect } from 'react';

const AD_URL = import.meta.env.VITE_AD_URL || 'https://www.google.com';
const AD_TITLE = import.meta.env.VITE_AD_TITLE || 'Special Offer — Click to Learn More';
const AD_DESCRIPTION = import.meta.env.VITE_AD_DESCRIPTION
  || 'Discover premium font tools and creative resources. Tap the ad below to continue.';

export default function AdModal({ isOpen, onClose }) {
  const [adClicked, setAdClicked] = useState(false);

  useEffect(() => {
    if (isOpen) setAdClicked(false);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAdClick = () => {
    window.open(AD_URL, '_blank', 'noopener,noreferrer');
    setAdClicked(true);
  };

  const handleClose = () => {
    setAdClicked(false);
    onClose();
  };

  return (
    <div className="ad-overlay" role="dialog" aria-modal="true" aria-labelledby="ad-title">
      <div className="ad-modal">
        <div className="ad-modal-header">
          <span className="ad-badge">Advertisement</span>
          {adClicked && (
            <button
              type="button"
              className="ad-close"
              onClick={handleClose}
              aria-label="Close advertisement"
            >
              ✕
            </button>
          )}
        </div>

        <h2 id="ad-title" className="ad-title">{AD_TITLE}</h2>
        <p className="ad-description">{AD_DESCRIPTION}</p>

        <button
          type="button"
          className="ad-creative"
          onClick={handleAdClick}
          aria-label="View advertisement"
        >
          <div className="ad-creative-inner">
            <span className="ad-creative-label">Sponsored</span>
            <span className="ad-creative-headline">{AD_TITLE}</span>
            <span className="ad-creative-cta">Click here →</span>
          </div>
        </button>

        {!adClicked ? (
          <p className="ad-instruction">
            Click the ad above to unlock the close button
          </p>
        ) : (
          <p className="ad-instruction ad-instruction--done">
            Thanks! You can now close this ad.
          </p>
        )}
      </div>
    </div>
  );
}
