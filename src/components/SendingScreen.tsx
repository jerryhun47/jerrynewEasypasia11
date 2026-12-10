import React, { useEffect } from 'react';
import { InstitutionInfo } from '../types/wallet';

interface SendingScreenProps {
  institution?: InstitutionInfo;
  receiverName?: string;
  receiverAccount?: string;
  amount?: number;
  onComplete: () => void;
}

export function SendingScreen({
  onComplete,
}: SendingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col h-full bg-[#FAFAFA] text-[#1A1F24]">
      {/* Centered Spinning Coin & Status */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-16">
        <div className="relative w-44 h-44 flex items-center justify-center perspective-800">
          {/* Flying Mini Green Paper Plane */}
          <div className="absolute z-10 pointer-events-none animate-plane-pass">
            <svg viewBox="0 0 24 24" className="w-6 h-6 drop-shadow-sm" fill="none">
              <path
                d="M2.5 11.5L21 4L14.5 20L11 13.5L2.5 11.5Z"
                fill="#00B156"
              />
              <path
                d="M21 4L11 13.5"
                stroke="#077A3E"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Rotating Reference Coin Image */}
          <div className="relative z-20 w-36 h-36 animate-coin-spin flex items-center justify-center">
            <img
              src="/assets/aistudio/sending_coin_transparent.png"
              alt="Sending Coin"
              className="w-full h-full object-contain select-none"
              draggable={false}
            />
          </div>
        </div>

        <h1 className="mt-6 text-[22px] font-bold text-[#1E242B] tracking-tight">
          Sending Money
        </h1>
        <p className="mt-1.5 text-[14px] font-medium text-[#5A6470]">
          Please wait
        </p>
      </div>
    </div>
  );
}
