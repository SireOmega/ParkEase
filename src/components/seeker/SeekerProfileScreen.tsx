import React from 'react';
import { Shield, CreditCard, HelpCircle, LogOut } from 'lucide-react';
import { useParkEase } from '../../context/ParkEaseContext';

export const SeekerProfileScreen: React.FC = () => {
  const { setSeekerScreen } = useParkEase();

  return (
    <section className="relative flex-1 flex flex-col h-full bg-[#F8FAFC] overflow-y-auto pb-16">
      <header className="px-5 pt-4 pb-3 bg-white border-b border-slate-200">
        <h1 className="text-lg font-extrabold text-slate-900">My Profile</h1>
      </header>

      <div className="p-4 space-y-4">
        {/* User Card */}
        <article className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center gap-4">
          <div
            aria-hidden="true"
            className="w-14 h-14 rounded-full bg-[#E8F5EE] text-[#1E6B43] flex items-center justify-center font-bold text-xl border-2 border-[#1E6B43]/20"
          >
            PS
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Priya Sharma</h2>
            <p className="text-xs text-slate-500 font-medium">priya.sharma@example.in</p>
            <div className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Verified Seeker • Bengaluru</span>
            </div>
          </div>
        </article>

        {/* Vehicles Registered */}
        <section className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            My Vehicles
          </h2>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <p className="font-bold text-slate-800">Honda Activa 6G</p>
                <p className="text-[10px] text-slate-400">KA 03 HM 4812 • Scooty</p>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                Primary
              </span>
            </li>
            <li className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100">
              <div>
                <p className="font-bold text-slate-800">Hyundai i20</p>
                <p className="text-[10px] text-slate-400">KA 01 MG 9204 • Car</p>
              </div>
            </li>
          </ul>
        </section>

        {/* Settings Links */}
        <ul className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-xs divide-y divide-slate-100 text-xs font-medium text-slate-700">
          <li>
            <button
              type="button"
              className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 text-left"
            >
              <span className="flex items-center gap-2.5">
                <CreditCard className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Saved Payment Methods (UPI / Cards)</span>
              </span>
              <span className="text-slate-400" aria-hidden="true">›</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              className="w-full p-3.5 flex items-center justify-between hover:bg-slate-50 text-left"
            >
              <span className="flex items-center gap-2.5">
                <HelpCircle className="w-4 h-4 text-slate-400" aria-hidden="true" />
                <span>Help & Support / VTU Academic Demo</span>
              </span>
              <span className="text-slate-400" aria-hidden="true">›</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => setSeekerScreen('splash')}
              className="w-full p-3.5 flex items-center justify-between hover:bg-red-50 text-red-600 font-bold text-left"
            >
              <span className="flex items-center gap-2.5">
                <LogOut className="w-4 h-4 text-red-500" aria-hidden="true" />
                <span>Switch Account / Logout</span>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
};
