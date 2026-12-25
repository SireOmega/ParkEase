import React, { useRef } from 'react';
import { useParkEase } from '../../context/ParkEaseContext';
import { Smartphone, LayoutDashboard, MapPin, Gauge, RotateCcw, Zap, ChevronDown } from 'lucide-react';
import { BENGALURU_CENTER } from '../../data/seedData';

export const PresenterBar: React.FC = () => {
  const {
    mode,
    setMode,
    setSeekerScreen,
    setUserCoordinates,
    setProviderScreen,
    setIsProviderLoggedIn,
    resetDemoData,
  } = useParkEase();

  const disclosureRef = useRef<HTMLDetailsElement>(null);

  const closeDisclosure = () => {
    if (disclosureRef.current) {
      disclosureRef.current.open = false;
    }
  };

  // Shortcut: Seeker Map (skips splash/login, sets coordinates, goes directly to map)
  const handleSeekerMapShortcut = () => {
    setMode('seeker');
    setUserCoordinates(BENGALURU_CENTER);
    setSeekerScreen('map');
    closeDisclosure();
  };

  // Shortcut: Provider Dashboard (skips login, sets logged-in flag, goes directly to dashboard)
  const handleProviderDashboardShortcut = () => {
    setMode('provider');
    setIsProviderLoggedIn(true);
    setProviderScreen('dashboard');
    closeDisclosure();
  };

  const handleReset = () => {
    resetDemoData();
    closeDisclosure();
  };

  return (
    <aside
      aria-label="Presenter control bar"
      className="relative shrink-0 z-50 bg-[#0F172A] text-white border-b border-slate-800 px-3 pt-[calc(0.375rem+env(safe-area-inset-top))] pb-1.5 shadow-md select-none text-xs"
    >
      <div className="flex items-center justify-between gap-2 max-w-7xl mx-auto">
        {/* Left: Mode Switcher */}
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 hidden lg:flex items-center gap-1.5 mr-1 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
            Presenter:
          </span>

          <div className="flex items-center p-0.5 bg-slate-800 rounded-lg border border-slate-700/80">
            <button
              type="button"
              onClick={() => setMode('seeker')}
              aria-pressed={mode === 'seeker'}
              className={`flex items-center gap-1 py-1 px-2 sm:px-2.5 rounded-md font-bold transition text-xs ${
                mode === 'seeker'
                  ? 'bg-[#1E6B43] text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="hidden lg:inline">Parking </span>Seeker
                <span className="hidden lg:inline"> App</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMode('provider')}
              aria-pressed={mode === 'provider'}
              className={`flex items-center gap-1 py-1 px-2 sm:px-2.5 rounded-md font-bold transition text-xs ${
                mode === 'provider'
                  ? 'bg-[#1E3A5F] text-white shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                <span className="hidden lg:inline">Parking </span>Provider
                <span className="hidden lg:inline"> Portal</span>
              </span>
            </button>
          </div>
        </div>

        {/* Right: Desktop Shortcuts */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <span className="text-[11px] text-slate-400 font-semibold hidden lg:inline">Shortcuts:</span>

          <button
            type="button"
            onClick={handleSeekerMapShortcut}
            title="Skip splash and location dialog to Seeker Map"
            className="flex items-center gap-1 py-1 px-2 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-bold transition"
          >
            <MapPin className="w-3 h-3 text-emerald-400" aria-hidden="true" />
            <span>Seeker Map</span>
          </button>

          <button
            type="button"
            onClick={handleProviderDashboardShortcut}
            title="Skip login directly to Provider Dashboard"
            className="flex items-center gap-1 py-1 px-2 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-bold transition"
          >
            <Gauge className="w-3 h-3 text-blue-400" aria-hidden="true" />
            <span>Provider Dashboard</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Re-seed all data to pristine initial state"
            className="flex items-center gap-1 py-1 px-2.5 rounded-md bg-rose-950/70 hover:bg-rose-900 border border-rose-800/80 text-rose-200 text-[11px] font-extrabold transition active:scale-95"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset Demo</span>
          </button>

          <div className="hidden lg:flex items-center gap-1 text-[10px] font-mono text-emerald-400/80 bg-emerald-950/40 border border-emerald-800/50 px-2 py-0.5 rounded ml-1">
            <Zap className="w-2.5 h-2.5" aria-hidden="true" />
            <span>Live Sync</span>
          </div>
        </div>

        {/* Mobile Right: Quick Reset + Native HTML <details> Shortcuts Disclosure */}
        <div className="flex sm:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            title="Reset Demo Data"
            className="flex items-center gap-1 py-1 px-2 rounded-md bg-rose-950/80 border border-rose-800 text-rose-200 text-[10px] font-extrabold"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <details ref={disclosureRef} className="presenter-disclosure">
            <summary
              aria-label="Toggle shortcuts menu"
              className="p-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700 inline-flex items-center justify-center"
            >
              <ChevronDown className="w-3.5 h-3.5 presenter-disclosure-chevron" aria-hidden="true" />
            </summary>

            <div className="presenter-disclosure-panel">
              <button
                type="button"
                onClick={handleSeekerMapShortcut}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-200 text-[11px] font-bold"
              >
                <MapPin className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                <span>Seeker Map</span>
              </button>
              <button
                type="button"
                onClick={handleProviderDashboardShortcut}
                className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-slate-200 text-[11px] font-bold"
              >
                <Gauge className="w-3 h-3 text-blue-400" aria-hidden="true" />
                <span>Provider Dash</span>
              </button>
            </div>
          </details>
        </div>
      </div>
    </aside>
  );
};
