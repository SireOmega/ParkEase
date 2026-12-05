import React, { useState } from 'react';
import { useParkEase } from '../../context/ParkEaseContext';
import { formatInr, formatDistance } from '../../utils/geo';
import { Clock, Calendar } from 'lucide-react';
import type { Booking } from '../../types/parkease';
import { BookingDetailsModal } from './BookingDetailsModal';

type BookingTab = 'Current' | 'Past';

export const MyBookingsScreen: React.FC = () => {
  const { state, cancelBooking } = useParkEase();
  const [activeTab, setActiveTab] = useState<BookingTab>('Current');
  const [inspectedBooking, setInspectedBooking] = useState<Booking | null>(null);

  const seekerBookings = state.bookings.filter((b) => state.seekerBookingIds.includes(b.id));

  const currentBookings = seekerBookings.filter(
    (b) => b.status === 'Pending' || b.status === 'Confirmed',
  );

  const pastBookings = seekerBookings.filter(
    (b) => b.status === 'Completed' || b.status === 'Cancelled' || b.status === 'Rejected',
  );

  const displayedList = activeTab === 'Current' ? currentBookings : pastBookings;

  return (
    <section className="relative flex-1 flex flex-col h-full bg-[#F8FAFC] overflow-hidden pb-16">
      {/* Screen Header */}
      <header className="px-5 pt-4 pb-3 bg-white border-b border-slate-200">
        <h1 className="text-lg font-extrabold text-slate-900">My Bookings</h1>

        {/* Segmented Tabs Current | Past */}
        <div role="tablist" aria-label="Booking history" className="mt-3 grid grid-cols-2 p-1 rounded-xl bg-slate-100">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'Current'}
            onClick={() => setActiveTab('Current')}
            className="segmented-tab"
          >
            Current ({currentBookings.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'Past'}
            onClick={() => setActiveTab('Past')}
            className="segmented-tab"
          >
            Past ({pastBookings.length})
          </button>
        </div>
      </header>

      {/* Bookings List */}
      <div className="flex-1 overflow-y-auto p-4">
        {displayedList.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400 mt-12">
            <Calendar className="w-12 h-12 text-slate-300 stroke-1 mb-2" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-600">
              No {activeTab.toLowerCase()} bookings
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {activeTab === 'Current'
                ? 'Search and reserve nearby parking spots on the map.'
                : 'Your completed or cancelled bookings will appear here.'}
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {displayedList.map((booking) => {
              const space = state.spaces.find((s) => s.id === booking.spaceId);

              return (
                <li key={booking.id}>
                  <article className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-xs flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200/80">
                        <img
                          src={space?.imageUrl ?? ''}
                          alt={booking.spaceTitle}
                          width={56}
                          height={56}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1">
                          <h2 className="text-sm font-bold text-slate-900 truncate">
                            {booking.spaceTitle}
                          </h2>
                          <span className="status-badge" data-status={booking.status}>
                            {booking.status}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 font-medium mt-0.5">
                          {space ? `${formatDistance(space.distanceMeters)} • ` : ''}
                          <span className="font-bold text-[#1E6B43] tabular-nums">
                            {formatInr(booking.totalPriceInr)}
                          </span>{' '}
                          ({booking.vehicleType})
                        </p>

                        <div className="mt-1 flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                          <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                          <span>{booking.scheduleLabel}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-semibold text-slate-400">
                        {booking.id}
                      </span>

                      <div className="flex items-center gap-2">
                        {activeTab === 'Current' && (
                          <button
                            type="button"
                            onClick={() => cancelBooking(booking.id)}
                            className="px-3 py-1.5 rounded-lg border border-red-300 text-red-600 hover:bg-red-50 text-xs font-bold transition"
                          >
                            Cancel
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setInspectedBooking(booking)}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Booking Details Modal */}
      {inspectedBooking && (
        <BookingDetailsModal
          booking={inspectedBooking}
          onClose={() => setInspectedBooking(null)}
        />
      )}
    </section>
  );
};
