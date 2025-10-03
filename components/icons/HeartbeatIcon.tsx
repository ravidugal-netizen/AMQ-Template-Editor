
import React from 'react';

export const HeartbeatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75l3 3m0 0l3-3m-3 3v-6m0 6h10.5a2.25 2.25 0 002.25-2.25v-1.5a2.25 2.25 0 00-2.25-2.25H6.75m12 5.25l-3-3m0 0l-3 3m3-3v-6m0 6h-1.5" />
    <path d="M12 21.75c4.828 0 8.75-3.922 8.75-8.75S16.828 4.25 12 4.25 3.25 8.172 3.25 13s3.922 8.75 8.75 8.75z" opacity="0.4" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 12.75h.01M12 12.75h.01M16.5 12.75h.01" />
  </svg>
);
