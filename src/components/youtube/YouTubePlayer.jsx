import { useState, useRef } from 'react';
import YouTube from 'react-youtube';
import { X } from 'lucide-react';

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@blaisejavi?sub_confirmation=1';

const YouTubePlayer = ({ videoId, title }) => {
  const timerRef = useRef(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupKey, setPopupKey] = useState(0);

  const handleStateChange = (event) => {
    const state = event.data;
    const YT = window.YT;

    if (state === YT.PlayerState.PLAYING) {
      setShowPopup(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setShowPopup(true);
        setPopupKey(k => k + 1);
      }, 2000);
    }

    if (state === YT.PlayerState.ENDED) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setShowPopup(true);
      setPopupKey(k => k + 1);
    }
  };

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 0,
      modestbranding: 1,
      rel: 0,
      playsinline: 1,
    },
  };

  if (!videoId) {
    return (
      <div className="aspect-video bg-gray-800 rounded-xl flex items-center justify-center text-gray-400">
        <span className="text-sm">No video ID provided</span>
      </div>
    );
  }

  return (
    <div className="relative aspect-video bg-black rounded-xl overflow-hidden">
      <YouTube
        videoId={videoId}
        opts={opts}
        title={title}
        onStateChange={handleStateChange}
        className="absolute inset-0 w-full h-full"
        iframeClassName="w-full h-full"
      />

      {showPopup && (
        <div
          key={popupKey}
          className="absolute bottom-6 right-6 z-30 max-w-xs w-80"
        >
          <div className="bg-slate-900/95 border border-slate-700/60 rounded-xl p-4 text-white backdrop-blur-md">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-red-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                  SUBSCRIBE ON YOUTUBE
                </span>
                <span className="bg-gray-700 text-gray-300 text-[10px] font-medium px-2 py-0.5 rounded">
                  Ad
                </span>
              </div>
              <button
                onClick={() => setShowPopup(false)}
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Close ad"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-sm text-gray-300 mb-3">
              Don't miss our latest construction videos — subscribe to our channel for full walkthroughs, tips & updates!
            </p>
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all hover:scale-105"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
              Subscribe Now
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default YouTubePlayer;
