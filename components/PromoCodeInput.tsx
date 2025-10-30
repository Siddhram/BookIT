'use client';

import { useState } from 'react';
import { PromoResponse } from '@/lib/validations';

interface PromoCodeInputProps {
  onValidate: (code: string) => Promise<PromoResponse>;
  onApply: (code: string, promo: PromoResponse) => void;
  disabled?: boolean;
}

export default function PromoCodeInput({ onValidate, onApply, disabled }: PromoCodeInputProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PromoResponse | null>(null);

  const handleApply = async () => {
    if (!code.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const normalized = code.toUpperCase();
      const response = await onValidate(normalized);
      setResult(response);
      
      if (response.valid) {
        onApply(normalized, response);
      }
    } catch (error) {
      setResult({
        valid: false,
        message: 'Failed to validate promo code',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleApply();
    }
  };

  return (
    <div className="space-y-2">
      <label htmlFor="promo-code" className="block text-sm font-medium text-gray-700">
        Promo Code (WELCOME10)
      </label>
      <div className="flex gap-2">
        <input
          id="promo-code"
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          onKeyPress={handleKeyPress}
          disabled={disabled || loading}
          placeholder="Enter code"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
          aria-label="Promo code input"
        />
        <button
          onClick={handleApply}
          disabled={!code.trim() || disabled || loading}
          className="px-6 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            'Apply'
          )}
        </button>
      </div>
      
      {result && (
        <div
          className={`p-3 rounded-lg text-sm ${
            result.valid
              ? 'bg-success/10 text-success border border-success/20'
              : 'bg-error/10 text-error border border-error/20'
          }`}
          role="alert"
        >
          {result.message}
        </div>
      )}
    </div>
  );
}
