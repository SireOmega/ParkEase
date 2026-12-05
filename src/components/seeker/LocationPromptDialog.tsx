import React, { useRef, useEffect } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { useParkEase } from '../../context/ParkEaseContext';
import { BENGALURU_CENTER } from '../../data/seedData';
import { isWithinBengaluru } from '../../utils/geo';

export const LocationPromptDialog: React.FC = () => {
  const { setSeekerScreen, setUserCoordinates } = useParkEase();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const proceedToMap = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setSeekerScreen('map');
  };

  const handleAllow = () => {
    if (typeof window !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const userPos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserCoordinates(isWithinBengaluru(userPos) ? userPos : BENGALURU_CENTER);
          proceedToMap();
        },
        () => {
          setUserCoordinates(BENGALURU_CENTER);
          proceedToMap();
        },
        { timeout: 5000, enableHighAccuracy: false },
      );
    } else {
      setUserCoordinates(BENGALURU_CENTER);
      proceedToMap();
    }
  };

  const handleDeny = () => {
    setUserCoordinates(BENGALURU_CENTER);
    proceedToMap();
  };

  return (
    <div className="relative flex-1 w-full h-full bg-slate-900 flex items-center justify-center">
      {/* Darkened Street Map Background Preview */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25 bg-[radial-gradient(#1E6B43_1px,transparent_1px)] [background-size:16px_16px]"
      />

      {/* Accessible native modal dialog per Modern Web Guidance */}
      <dialog
        ref={dialogRef}
        aria-labelledby="location-dialog-title"
        onCancel={(e) => {
          e.preventDefault();
          handleDeny();
        }}
        className="modal-dialog p-6"
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#E8F5EE] text-[#1E6B43] flex items-center justify-center mb-4">
            <Navigation className="w-7 h-7" aria-hidden="true" />
          </div>

          <h1 id="location-dialog-title" className="text-lg font-bold text-slate-900">
            Allow Location Access?
          </h1>

          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Allow ParkEase to access your location? This helps us show you nearby parking spaces.
          </p>

          <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Bengaluru (Central)</span>
          </div>

          <div className="mt-6 w-full flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleAllow}
              autoFocus
              className="btn-primary w-full py-3 px-4 rounded-xl text-sm shadow"
            >
              Allow
            </button>
            <button
              type="button"
              onClick={handleDeny}
              className="w-full py-2.5 px-4 rounded-xl text-slate-500 hover:text-slate-800 font-medium text-sm transition"
            >
              Do Not Allow
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
};
