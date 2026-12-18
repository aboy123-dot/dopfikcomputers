import React from "react";

interface DirectorSignatureProps {
  className?: string;
  strokeColor?: string;
}

/**
 * Clean vector handwritten signature for Mr. Domkpa Dominic (Director).
 * Vector SVG renders crisply in DOM, print, and PNG exports without CORS issues.
 */
export function DirectorSignature({
  className = "h-11 w-40",
  strokeColor = "#0f172a",
}: DirectorSignatureProps) {
  return (
    <svg
      viewBox="0 0 260 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Signature of Mr. Domkpa Dominic, Director"
    >
      {/* Initial D flourish */}
      <path
        d="M24 54C26 36 32 16 40 12C45 9 43 32 31 46C22 56 14 55 18 46C24 34 52 24 62 34C69 41 60 56 43 57C31 58 29 48 40 43"
        stroke={strokeColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Flowing 'omkpa' stroke */}
      <path
        d="M64 46C67 39 73 39 74 45C75 50 69 52 67 47C73 43 80 39 83 47C85 41 91 39 94 47C97 40 103 40 106 47C111 45 117 24 121 18C123 15 116 44 115 51C120 44 127 38 130 43C132 47 123 48 122 46C125 48 131 51 136 47C141 43 145 38 147 45C148 53 145 64 143 69C145 57 151 39 158 41C163 42 160 51 154 49C162 49 170 40 175 43C178 45 174 51 169 49C174 50 183 48 190 44"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Dominic flourish & underline */}
      <path
        d="M196 34C202 22 212 14 218 18C224 22 213 43 200 47C212 45 224 39 236 42"
        stroke={strokeColor}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22 65C78 58 158 55 242 58"
        stroke={strokeColor}
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}
