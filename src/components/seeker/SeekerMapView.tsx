import React, { useState, useMemo } from 'react';
import { Menu, Bell, Search, Star, ArrowRight } from 'lucide-react';
import { ParkEaseLogo } from '../ui/ParkEaseLogo';
import { InteractiveSvgMap } from '../map/InteractiveSvgMap';
import { useParkEase } from '../../context/ParkEaseContext';
import { formatDistance, formatInr } from '../../utils/geo';
import type { VehicleFilter } from '../../types/parkease';

const FILTER_OPTIONS: readonly VehicleFilter[] = ['All', 'Car', 'Scooty', 'Bike'];

export const SeekerMapView: React.FC = () => {
  const {
    state,
    selectedSpaceId,
    setSelectedSpaceId,
    activeFilter,
    setActiveFilter,
    setSeekerScreen,
    userCoordinates,
  } = useParkEase();

  const [searchQuery, setSearchQuery] = useState('');

  const filteredSpaces = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return state.spaces.filter((space) => {
      if (!space.isActive) return false;
      if (activeFilter !== 'All' && !space.supportedVehicles.includes(activeFilter)) {
        return false;
      }
      if (query) {
        return space.title.toLowerCase().includes(query) || space.address.toLowerCase().includes(query);
      }
      return true;
    });
  }, [state.spaces, activeFilter, searchQuery]);

  const activeSpace = filteredSpaces.find((space) => space.id === selectedSpaceId) ?? filteredSpaces[0];

  return (
    <section className="seeker-map relative flex-1 min-h-0 overflow-y-auto bg-[#F1F5F9]">
      <h1 className="visually-hidden">Nearby Parking Spaces in Bengaluru</h1>

      {/* Top Header */}
      <header className="relative shrink-0 z-20 flex items-center justify-between px-4 py-2 [@media(max-height:22rem)]:py-0 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
        <button
          type="button"
          aria-label="Menu"
          className="p-2 text-slate-700 hover:bg-slate-100 rounded-full transition"
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5">
          <ParkEaseLogo size="sm" showWordmark />
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="p-2 text-slate-700 hover:bg-slate-100 rounded-full transition relative"
        >
          <Bell className="w-5 h-5" aria-hidden="true" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
        </button>
      </header>

      {/* Search and vehicle filters */}
      <div className="relative shrink-0 z-20 px-3.5 pt-2 flex flex-col gap-2">
        <search className="relative w-full">
          <label htmlFor="seeker-space-search" className="visually-hidden">
            Search nearby parking spaces
          </label>
          <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" aria-hidden="true" />
          </div>
          <input
            id="seeker-space-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search nearby..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white text-slate-900 text-base framed:text-sm font-medium placeholder-slate-400 shadow-md border border-slate-200/80 focus:outline-none focus:ring-2 focus:ring-[#1E6B43]/50 transition"
          />
        </search>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter by vehicle type"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter)}
                className="filter-pill flex-1"
              >
                {filter === 'All' ? 'All Spaces' : filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Map Engine */}
      <div className="seeker-map-canvas flex-1 min-h-48 relative z-10">
        <InteractiveSvgMap
          spaces={filteredSpaces}
          selectedSpaceId={activeSpace?.id ?? null}
          onSelectSpace={(id) => setSelectedSpaceId(id)}
          userCoordinates={userCoordinates}
        />
      </div>

      {/* Preview the selected result above the navigation */}
      {activeSpace ? (
        <div className="relative shrink-0 px-3.5 py-2.5 [@media(max-height:22rem)]:py-1 z-20">
          <button
            type="button"
            onClick={() => {
              setSelectedSpaceId(activeSpace.id);
              setSeekerScreen('details');
            }}
            className="w-full text-left bg-white rounded-2xl p-3 [@media(max-height:22rem)]:p-1.5 shadow-xl border border-slate-200/90 flex items-center gap-3.5 cursor-pointer hover:border-[#1E6B43] transition-all active:scale-[0.99] group"
          >
            <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200/60">
              <img
                src={activeSpace.imageUrl}
                alt={activeSpace.title}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <h2 className="text-sm font-bold text-slate-900 truncate">{activeSpace.title}</h2>
                <div className="flex items-center gap-0.5 text-amber-500 shrink-0 text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  <span className="text-slate-800">
                    {activeSpace.rating > 0 ? activeSpace.rating.toFixed(1) : 'New'}
                  </span>
                </div>
              </div>

              <p className="mt-1 text-xs text-slate-500 font-medium">
                {formatDistance(activeSpace.distanceMeters)} •{' '}
                <span className="font-bold text-[#1E6B43] tabular-nums">
                  {formatInr(activeSpace.hourlyRateInr)}/hr
                </span>
              </p>

              <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
                <span>
                  {activeSpace.dimensionsFt.width}×{activeSpace.dimensionsFt.length} ft
                </span>
                <span className="text-[#1E6B43] font-semibold inline-flex items-center gap-1">
                  Book{' '}
                  <ArrowRight
                    className="w-3 h-3 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </button>
        </div>
      ) : (
        <p role="status" className="m-3.5 rounded-2xl bg-white p-4 text-center text-sm text-slate-600 shadow-md">
          No matching spaces. Try a different search or vehicle type.
        </p>
      )}
    </section>
  );
};
