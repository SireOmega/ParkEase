import React from 'react';
import { MapPin, CalendarDays, User } from 'lucide-react';
import { useParkEase } from '../../context/ParkEaseContext';

export const SeekerBottomNav: React.FC = () => {
  const { seekerScreen, setSeekerScreen } = useParkEase();

  const isHidden =
    seekerScreen === 'splash' ||
    seekerScreen === 'location' ||
    seekerScreen === 'details' ||
    seekerScreen === 'confirmation';

  if (isHidden) {
    return null;
  }

  return (
    <nav
      aria-label="Seeker navigation"
      className="absolute bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/90 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] px-6 flex items-center justify-around shadow-lg"
    >
      <button
        type="button"
        onClick={() => setSeekerScreen('map')}
        aria-current={seekerScreen === 'map' ? 'page' : undefined}
        className="seeker-nav-item"
      >
        <MapPin className="w-5 h-5" aria-hidden="true" />
        <span className="text-[11px] font-semibold">Home</span>
      </button>

      <button
        type="button"
        onClick={() => setSeekerScreen('bookings')}
        aria-current={seekerScreen === 'bookings' ? 'page' : undefined}
        className="seeker-nav-item"
      >
        <CalendarDays className="w-5 h-5" aria-hidden="true" />
        <span className="text-[11px] font-semibold">Bookings</span>
      </button>

      <button
        type="button"
        onClick={() => setSeekerScreen('profile')}
        aria-current={seekerScreen === 'profile' ? 'page' : undefined}
        className="seeker-nav-item"
      >
        <User className="w-5 h-5" aria-hidden="true" />
        <span className="text-[11px] font-semibold">Profile</span>
      </button>
    </nav>
  );
};
