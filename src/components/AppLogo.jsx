import React from "react";

export default function AppLogo({ className = "w-8 h-8", withText = true, textClassName = "text-xl font-bold" }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
          fill="url(#paint0_linear)"
          fillOpacity="0.15"
        />
        <path
          d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
          stroke="url(#paint1_linear)"
          strokeWidth="2"
        />
        <path
          d="M7 12H9.5L11 8L13.5 17L15 12H17"
          stroke="url(#paint2_linear)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="4" fill="url(#paint3_radial)" opacity="0.4" />
        <defs>
          <linearGradient id="paint0_linear" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="paint1_linear" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
          <linearGradient id="paint2_linear" x1="7" y1="12" x2="17" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
          <radialGradient id="paint3_radial" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(12 12) rotate(90) scale(4)">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      {withText && (
        <span className={`bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent ${textClassName}`}>
          RiskSetu
        </span>
      )}
    </div>
  );
}
