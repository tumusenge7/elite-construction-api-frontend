import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function TruncatedDescription({ text, maxHeight = 'max-h-12', className = '' }) {
  const [expanded, setExpanded] = useState(false);
  const contentRef = useRef(null);
  const [clamp, setClamp] = useState(true);

  useEffect(() => {
    if (contentRef.current) {
      const isOverflowing =
        contentRef.current.scrollHeight > contentRef.current.clientHeight;
      setClamp(isOverflowing);
    }
  }, [text, expanded]);

  const toggle = () => setExpanded(!expanded);

  return (
    <div className={`relative ${className}`}>
      <p
        ref={contentRef}
        className={`text-sm text-gray-600 leading-relaxed transition-all duration-200 ${
          clamp && !expanded ? maxHeight + ' overflow-hidden' : ''
        }`}
      >
        {text}
      </p>
      {clamp && (
        <button
          onClick={toggle}
          className="mt-1 flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-gray-700 focus:outline-none"
          aria-label={expanded ? 'Show less' : 'Show more'}
        >
          <ChevronDown
            size={14}
            className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
          />
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  );
}
