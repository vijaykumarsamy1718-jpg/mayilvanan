import React from 'react';
import { motion } from 'framer-motion';

interface WorkclerkLogoProps {
  className?: string;
}

export const WorkclerkLogo: React.FC<WorkclerkLogoProps> = ({
  className = 'w-8 h-6',
}) => {
  return (
    <motion.svg
      viewBox="0 0 42 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      animate={{
        y: [0, -1.5, 0],
        filter: [
          'drop-shadow(0 0 4px rgba(56,189,248,0.45))',
          'drop-shadow(0 0 9px rgba(192,132,252,0.65))',
          'drop-shadow(0 0 4px rgba(251,146,60,0.45))',
        ],
      }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <defs>
        <linearGradient
          id="mv-grad-a"
          x1="2"
          y1="4"
          x2="26"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#38BDF8">
            <animate
              attributeName="stop-color"
              values="#38BDF8;#C084FC;#FB923C;#38BDF8"
              dur="4.5s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="55%" stopColor="#818CF8">
            <animate
              attributeName="stop-color"
              values="#818CF8;#F472B6;#38BDF8;#818CF8"
              dur="4.5s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="100%" stopColor="#C084FC" />
        </linearGradient>
        <linearGradient
          id="mv-grad-b"
          x1="22"
          y1="4"
          x2="40"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="55%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#F472B6" />
        </linearGradient>
      </defs>

      {/* Stylized geometric "M" stroke */}
      <motion.path
        d="M4.5 26V6.5L13.5 18.5L22.5 6.5V26"
        stroke="url(#mv-grad-a)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Stylized geometric "V" wing */}
      <motion.path
        d="M25.5 7.5L31.5 25.5L37.5 7.5"
        stroke="url(#mv-grad-b)"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.2 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />
    </motion.svg>
  );
};

