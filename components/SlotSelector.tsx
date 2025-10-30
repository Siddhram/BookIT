'use client';

import { formatTime } from '@/lib/utils';

interface TimeSlot {
  time: string;
  slotId: string;
  seatsAvailable: number;
}

interface SlotSelectorProps {
  slots: TimeSlot[];
  selectedSlot: string | null;
  onSlotSelect: (slotId: string, time: string) => void;
}

export default function SlotSelector({ slots, selectedSlot, onSlotSelect }: SlotSelectorProps) {
  if (slots.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p>No time slots available for this date</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h4 className="font-medium text-gray-900 mb-3">Select Time</h4>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {slots.map((slot) => {
          const isSelected = selectedSlot === slot.slotId;
          const isSoldOut = slot.seatsAvailable === 0;
          const isLowSeats = slot.seatsAvailable > 0 && slot.seatsAvailable <= 3;

          return (
            <button
              key={slot.slotId}
              onClick={() => !isSoldOut && onSlotSelect(slot.slotId, slot.time)}
              disabled={isSoldOut}
              className={`
                relative px-4 py-3 rounded-lg border-2 transition-all text-sm font-medium
                ${isSelected
                  ? 'border-primary-600 bg-primary-50 text-primary-700'
                  : isSoldOut
                    ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                    : 'border-gray-200 hover:border-primary-300 hover:bg-primary-50'
                }
              `}
            >
              <div className="flex flex-col items-center">
                <span className="font-semibold">{formatTime(slot.time)}</span>
                <span className={`text-xs mt-1 ${isSoldOut ? 'text-error' : isLowSeats ? 'text-warning' : 'text-gray-500'}`}>
                  {isSoldOut ? 'Sold Out' : `${slot.seatsAvailable} seats`}
                </span>
              </div>
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <svg className="w-4 h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
