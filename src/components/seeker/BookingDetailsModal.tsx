import React, { useRef, useEffect } from 'react';
import type { Booking } from '../../types/parkease';
import { formatInr } from '../../utils/geo';
import { X, Calendar, Clock, Car, MapPin } from 'lucide-react';
import { useParkEase } from '../../context/ParkEaseContext';

interface BookingDetailsModalProps {
  readonly booking: Booking;
  readonly onClose: () => void;
}

export const BookingDetailsModal: React.FC<BookingDetailsModalProps> = ({ booking, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { state } = useParkEase();
  const space = state.spaces.find((s) => s.id === booking.spaceId);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="booking-detail-title"
      {...({ closedby: 'any' } as Record<string, string>)}
      className="modal-dialog p-5 text-left"
    >
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h1 id="booking-detail-title" className="text-base font-extrabold text-slate-900">
          Booking Details
        </h1>
        <form method="dialog">
          <button
            type="submit"
            aria-label="Close dialog"
            className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </form>
      </div>

      <dl className="mt-4 space-y-3 text-xs">
        {/* Booking ID & Status */}
        <div className="flex items-center justify-between">
          <dt className="visually-hidden">Booking ID</dt>
          <dd className="font-mono font-bold text-sm text-[#1E6B43]">{booking.id}</dd>
          <dd>
            <span className="status-badge" data-status={booking.status}>
              {booking.status}
            </span>
          </dd>
        </div>

        {/* Space Title & Address */}
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
          <dt className="font-bold text-slate-900">{booking.spaceTitle}</dt>
          {space && (
            <dd className="mt-1 flex items-start gap-1 text-[11px] text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
              <address className="not-italic">{space.address}</address>
            </dd>
          )}
        </div>

        {/* Schedule */}
        <div className="flex items-center gap-2 text-slate-600">
          <dt className="visually-hidden">Schedule</dt>
          <Calendar className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          <dd>{booking.scheduleLabel}</dd>
        </div>

        {/* Vehicle & Duration */}
        <div className="flex items-center justify-between py-2 border-y border-slate-100">
          <div className="flex items-center gap-1.5 text-slate-600">
            <dt className="visually-hidden">Vehicle</dt>
            <Car className="w-4 h-4 text-slate-400" aria-hidden="true" />
            <dd className="font-semibold">{booking.vehicleType}</dd>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600">
            <dt className="visually-hidden">Duration</dt>
            <Clock className="w-4 h-4 text-slate-400" aria-hidden="true" />
            <dd className="font-semibold">{booking.durationHours} hr(s)</dd>
          </div>
        </div>

        {/* Total Price */}
        <div className="flex items-center justify-between pt-1">
          <dt className="font-medium text-slate-500">Amount Paid / Due:</dt>
          <dd className="text-base font-black text-slate-900 tabular-nums">
            {formatInr(booking.totalPriceInr)}
          </dd>
        </div>
      </dl>

      <form method="dialog" className="mt-5">
        <button
          type="submit"
          autoFocus
          className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition"
        >
          Close
        </button>
      </form>
    </dialog>
  );
};
