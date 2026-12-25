import React, { useState } from 'react';
import { ArrowLeft, Heart, Star, Clock, Maximize2, ShieldCheck, Check } from 'lucide-react';
import { useParkEase } from '../../context/ParkEaseContext';
import { formatDistance, formatInr } from '../../utils/geo';
import type { VehicleType } from '../../types/parkease';

type DurationChoice = 1 | 2 | 3 | 'custom';

export const SpaceDetailsScreen: React.FC = () => {
  const {
    state,
    selectedSpaceId,
    setSeekerScreen,
    createBooking,
    activeFilter,
    toggleFavorite,
  } = useParkEase();

  const space = state.spaces.find((s) => s.id === selectedSpaceId) ?? state.spaces[0];
  const isFavorite = space ? state.favoriteSpaceIds.includes(space.id) : false;

  const defaultVehicle: VehicleType =
    space && activeFilter !== 'All' && space.supportedVehicles.includes(activeFilter)
      ? activeFilter
      : space?.supportedVehicles[0] ?? 'Car';

  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>(defaultVehicle);
  const [durationChoice, setDurationChoice] = useState<DurationChoice>(2);
  const [customHours, setCustomHours] = useState<number>(4);

  if (!space) {
    return (
      <div className="flex-1 flex items-center justify-center p-6 text-slate-500">
        Space not found.
      </div>
    );
  }

  const effectiveDuration = durationChoice === 'custom' ? Math.max(1, customHours) : durationChoice;
  const totalPrice = space.hourlyRateInr * effectiveDuration;

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking({
      space,
      vehicleType: selectedVehicle,
      durationHours: effectiveDuration,
    });
    setSeekerScreen('confirmation');
  };

  return (
    <article className="relative flex-1 flex flex-col h-full bg-white overflow-y-auto">
      {/* Top Banner Image with Overlay Controls */}
      <div className="relative w-full h-56 bg-slate-900 shrink-0">
        <img
          src={space.imageUrl}
          alt={space.title}
          width={400}
          height={250}
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-black/30"
        />

        {/* Back Arrow & Favorite Heart */}
        <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
          <button
            type="button"
            onClick={() => setSeekerScreen('map')}
            aria-label="Back to map"
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-slate-800 shadow hover:bg-white transition"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => toggleFavorite(space.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={isFavorite}
            className={`w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow transition ${
              isFavorite ? 'text-rose-600' : 'text-slate-600 hover:text-rose-500'
            }`}
          >
            <Heart
              className={`w-5 h-5 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="absolute bottom-3 left-4">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-600/90 text-white text-xs font-semibold backdrop-blur-xs">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> Verified Host
          </span>
        </div>
      </div>

      {/* Space Details Body */}
      <form onSubmit={handleBookNow} className="p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex-1 flex flex-col">
        <header>
          <h1 className="text-xl font-extrabold text-slate-900 leading-tight">{space.title}</h1>
          <address className="mt-1 text-xs text-slate-500 leading-normal not-italic">
            {space.address}
          </address>

          <div className="mt-2.5 flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1 font-semibold text-slate-800">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{space.rating > 0 ? space.rating.toFixed(1) : 'New'}</span>
              <span className="text-slate-400 font-normal">
                ({space.reviewCount > 0 ? `${space.reviewCount} reviews` : 'Fresh listing'})
              </span>
            </div>
            <span className="text-slate-300" aria-hidden="true">•</span>
            <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
              {formatDistance(space.distanceMeters)} ({space.walkMinutes} min walk)
            </span>
          </div>
        </header>

        {/* Specs Pill Row */}
        <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
            <Maximize2 className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <div>
              <dt className="text-[10px] text-slate-400 font-medium">Dimensions</dt>
              <dd className="font-semibold text-slate-800 tabular-nums">
                {space.dimensionsFt.width} × {space.dimensionsFt.length} ft
              </dd>
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-2">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <div>
              <dt className="text-[10px] text-slate-400 font-medium">Availability</dt>
              <dd className="font-semibold text-slate-800 text-balance">{space.availabilityWindow}</dd>
            </div>
          </div>
        </dl>

        {/* Hourly Rate Display */}
        <div className="mt-4 pb-4 border-b border-slate-100 flex items-baseline justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            Hourly Rate
          </span>
          <span className="text-2xl font-black text-[#1E6B43] tabular-nums">
            {formatInr(space.hourlyRateInr)}{' '}
            <span className="text-xs font-semibold text-slate-500">/ hour</span>
          </span>
        </div>

        {/* Supported Vehicle Selector (Native radio inputs styled via CSS :has(:checked)) */}
        <fieldset className="mt-4">
          <legend className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
            Select Vehicle
          </legend>
          <div className="grid grid-cols-3 gap-2">
            {space.supportedVehicles.map((v) => (
              <label
                key={v}
                data-variant="tint"
                className="choice-tile py-2 px-3 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <input
                  type="radio"
                  name="seeker-vehicle"
                  value={v}
                  checked={selectedVehicle === v}
                  onChange={() => setSelectedVehicle(v)}
                  className="visually-hidden"
                />
                <span className="choice-check-indicator" aria-hidden="true">
                  <Check className="w-3.5 h-3.5 text-[#1E6B43]" />
                </span>
                <span>{v}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Duration Selection (Native radio inputs styled via CSS :has(:checked)) */}
        <fieldset className="mt-5">
          <legend className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">
            Parking Duration
          </legend>
          <div className="grid grid-cols-4 gap-2">
            {([1, 2, 3] as const).map((hours) => (
              <label
                key={hours}
                data-variant="solid"
                className="choice-tile py-2 text-xs font-bold flex items-center justify-center"
              >
                <input
                  type="radio"
                  name="parking-duration"
                  value={hours}
                  checked={durationChoice === hours}
                  onChange={() => setDurationChoice(hours)}
                  className="visually-hidden"
                />
                <span>
                  {hours} hr{hours > 1 ? 's' : ''}
                </span>
              </label>
            ))}

            <label
              data-variant="solid"
              className="choice-tile py-2 text-xs font-bold flex items-center justify-center"
            >
              <input
                type="radio"
                name="parking-duration"
                value="custom"
                checked={durationChoice === 'custom'}
                onChange={() => setDurationChoice('custom')}
                className="visually-hidden"
              />
              <span>Custom</span>
            </label>
          </div>

          {durationChoice === 'custom' && (
            <div className="mt-2.5 flex items-center gap-2 p-2 rounded-xl bg-slate-50 border border-slate-200">
              <label htmlFor="custom-hours-input" className="text-xs text-slate-500 font-medium">
                Hours (1–24):
              </label>
              <input
                id="custom-hours-input"
                type="number"
                min={1}
                max={24}
                value={customHours}
                onChange={(e) => setCustomHours(Math.max(1, Math.min(24, Number(e.target.value))))}
                className="w-16 px-2 py-1 text-xs font-bold border border-slate-300 rounded-lg text-slate-900 text-center"
              />
            </div>
          )}
        </fieldset>

        {/* Live Total Price & Book Now CTA */}
        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-medium text-slate-500">
              Total Price ({effectiveDuration} hr{effectiveDuration > 1 ? 's' : ''}):
            </span>
            <span className="text-xl font-black text-slate-900 tabular-nums">
              {formatInr(totalPrice)}
            </span>
          </div>

          <button
            type="submit"
            className="btn-primary w-full py-3.5 px-6 rounded-2xl text-base shadow-lg"
          >
            Book Now
          </button>
        </div>
      </form>
    </article>
  );
};
