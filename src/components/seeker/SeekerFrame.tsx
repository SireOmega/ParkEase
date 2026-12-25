import React from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';

interface SeekerFrameProps {
  readonly children: React.ReactNode;
}

export const SeekerFrame: React.FC<SeekerFrameProps> = ({ children }) => {
  return (
    <div className="flex flex-1 min-h-0 items-center justify-center framed:p-6 framed:bg-slate-100">
      <div className="relative w-full h-full framed:max-h-[844px] framed:w-[390px] bg-[#F8FAFC] rounded-none framed:rounded-[44px] framed:border-[8px] framed:border-slate-800 framed:shadow-2xl overflow-hidden flex flex-col">
        {/* Mobile Mock Notch / Dynamic Island & Status Bar (shown only on desktop frame) */}
        <div
          aria-hidden="true"
          className="hidden framed:flex items-center justify-between px-7 pt-3 pb-1 text-slate-800 text-xs font-semibold z-30 select-none bg-transparent"
        >
          <span>9:41</span>
          <div className="w-24 h-4 bg-slate-900 rounded-full" />
          <div className="flex items-center gap-1.5 text-slate-700">
            <Signal className="w-3.5 h-3.5" />
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Inner Mobile Screen Content */}
        <main className="relative flex-1 flex flex-col overflow-hidden">{children}</main>

        {/* Mobile Home Bar Indicator (desktop frame only) */}
        <div
          aria-hidden="true"
          className="hidden framed:flex justify-center pb-2 pt-1 bg-transparent z-30 select-none"
        >
          <div className="w-32 h-1 bg-slate-400/80 rounded-full" />
        </div>
      </div>
    </div>
  );
};
