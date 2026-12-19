import React from 'react';
import { siteConfig, SocialLink } from '../data/siteConfig';

interface SocialLinksProps {
  variant?: 'light' | 'dark';
  showLabels?: boolean;
  className?: string;
}

function SocialIcon({ platform }: { platform: SocialLink['platform'] }) {
  if (platform === 'instagram') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 shrink-0"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }

  if (platform === 'facebook') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-4 h-4 shrink-0"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-4 h-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  variant = 'light',
  showLabels = false,
  className = '',
}) => {
  const linkClasses =
    variant === 'dark'
      ? 'inline-flex items-center gap-2 px-3 py-2 rounded-xs border border-[#F5F1E9]/15 bg-[#263D30]/60 text-[#F5F1E9]/90 hover:text-[#FFFDF9] hover:border-[#B59465] hover:bg-[#263D30] transition-colors text-xs font-medium whitespace-nowrap'
      : 'inline-flex items-center gap-2 px-3 py-2 rounded-xs border border-[#263D30]/15 bg-[#F5F1E9] text-[#192B21] hover:text-[#FFFDF9] hover:border-[#263D30] hover:bg-[#263D30] transition-colors text-xs font-medium whitespace-nowrap';

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {siteConfig.socialLinks.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.ariaLabel}
          title={social.ariaLabel}
          className={linkClasses}
        >
          <SocialIcon platform={social.platform} />
          {showLabels && <span>{social.label}</span>}
        </a>
      ))}
    </div>
  );
};
