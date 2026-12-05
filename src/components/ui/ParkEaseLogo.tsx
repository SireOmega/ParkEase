import React from 'react';

interface ParkEaseLogoProps {
  readonly size?: 'sm' | 'md' | 'lg' | 'xl';
  readonly showWordmark?: boolean;
  readonly className?: string;
}

export const ParkEaseLogo: React.FC<ParkEaseLogoProps> = ({
  size = 'md',
  showWordmark = false,
  className = '',
}) => {
  return (
    <div className={`parkease-logo ${className}`} data-size={size}>
      {/* Green Map Pin with white bold "P" */}
      <div className="parkease-logo-pin">
        <svg
          viewBox="0 0 40 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="parkease-logo-svg"
        >
          <path
            d="M20 0C8.954 0 0 8.954 0 20C0 32.5 17.5 46.2 18.9 47.3C19.5 47.8 20.5 47.8 21.1 47.3C22.5 46.2 40 32.5 40 20C40 8.954 31.046 0 20 0Z"
            fill="#1E6B43"
          />
          <ellipse cx="20" cy="18" rx="14" ry="14" fill="#2E8B57" opacity="0.35" />
          <text
            x="20"
            y="25"
            fontFamily="Inter, system-ui, sans-serif"
            fontSize="18"
            fontWeight="800"
            fill="#FFFFFF"
            textAnchor="middle"
          >
            P
          </text>
        </svg>
      </div>

      {showWordmark && (
        <span className="parkease-logo-wordmark">
          Park<span className="text-[#1E6B43]">Ease</span>
        </span>
      )}
    </div>
  );
};
