export function calculateDiscount(price: number, type: 'percent' | 'amount', value: number) {
  if (type === 'percent') {
    return Math.round(price * (value / 100));
  }
  if (type === 'amount') {
    return Math.min(value, price);
  }
  return 0;
}

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return price ? `₹${price.toLocaleString('en-IN')}` : '';
}

export function formatDate(date: string | Date | undefined) {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatTime(timeString: string): string {
  const [hours, minutes] = timeString.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}
