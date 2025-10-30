'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import { formatPrice, formatDate, formatTime } from '@/lib/utils';
import { BookingResponse } from '@/lib/validations';

export default function BookingResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<BookingResponse | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const data = sessionStorage.getItem('bookingResult');
    if (data) {
      const parsed = JSON.parse(data);
      setResult(parsed);
      if (parsed.success) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }
  }, []);

  if (!result) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fef3c7',
        padding: '20px'
      }}>
        <div style={{
          textAlign: 'center',
          background: '#fff',
          padding: '48px',
          border: '4px solid #000',
          boxShadow: '8px 8px 0 rgba(0,0,0,1)',
          maxWidth: '400px'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            border: '8px solid #000',
            borderTop: '8px solid #22d3ee',
            borderRadius: '50%',
            margin: '0 auto 24px',
            animation: 'spin 1s linear infinite'
          }}></div>
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#4b5563', marginBottom: '24px' }}>
            Loading booking details...
          </p>
          <button
            onClick={() => router.push('/')}
            style={{
              background: '#000',
              color: '#fff',
              padding: '14px 28px',
              border: '4px solid #000',
              fontWeight: 'bold',
              fontSize: '16px',
              cursor: 'pointer',
              boxShadow: '4px 4px 0 rgba(0,0,0,1)',
              transition: 'all 0.1s'
            }}
          >
            BACK TO HOME
          </button>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
      </div>
    );
  }

  if (!result.success) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fef3c7',
        padding: '20px'
      }}>
        <div style={{
          maxWidth: '500px',
          width: '100%',
          background: '#fff',
          border: '4px solid #000',
          padding: '48px',
          boxShadow: '8px 8px 0 rgba(0,0,0,1)',
          textAlign: 'center'
        }}>
          <div style={{
            width: '96px',
            height: '96px',
            background: '#dc2626',
            border: '4px solid #000',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            boxShadow: '4px 4px 0 rgba(0,0,0,1)'
          }}>
            <svg style={{ width: '48px', height: '48px', color: '#fff' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          
          <h1 style={{
            fontSize: '32px',
            fontWeight: '900',
            color: '#000',
            marginBottom: '16px'
          }}>
            BOOKING FAILED
          </h1>
          <p style={{
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#4b5563',
            marginBottom: '32px'
          }}>
            {result.error || 'We encountered an error while processing your booking. Please try again.'}
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button
              onClick={() => router.back()}
              style={{
                background: '#000',
                color: '#fff',
                padding: '16px 32px',
                border: '4px solid #000',
                fontWeight: 'bold',
                fontSize: '16px',
                cursor: 'pointer',
                boxShadow: '4px 4px 0 rgba(0,0,0,1)',
                transition: 'all 0.1s'
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translate(4px, 4px)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = '4px 4px 0 rgba(0,0,0,1)';
              }}
            >
              TRY AGAIN
            </button>
            <button
              onClick={() => router.push('/')}
              style={{
                background: '#fff',
                color: '#000',
                padding: '16px 32px',
                border: '4px solid #000',
                fontWeight: 'bold',
                fontSize: '16px',
                cursor: 'pointer',
                boxShadow: '4px 4px 0 rgba(0,0,0,1)',
                transition: 'all 0.1s'
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'translate(4px, 4px)';
                e.currentTarget.style.boxShadow = 'none';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'translate(0, 0)';
                e.currentTarget.style.boxShadow = '4px 4px 0 rgba(0,0,0,1)';
              }}
            >
              BACK TO HOME
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fef3c7',
      padding: '48px 20px'
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Success Card */}
        <div style={{
          background: '#fff',
          border: '4px solid #000',
          boxShadow: '8px 8px 0 rgba(0,0,0,1)',
          marginBottom: '32px'
        }}>
          {/* Header */}
          <div style={{
            background: '#22d3ee',
            borderBottom: '4px solid #000',
            padding: '48px 32px',
            textAlign: 'center'
          }}>
            <div style={{
              width: '96px',
              height: '96px',
              background: '#fff',
              border: '4px solid #000',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 24px',
              boxShadow: '4px 4px 0 rgba(0,0,0,1)'
            }}>
              <svg style={{ width: '56px', height: '56px', color: '#10b981' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 style={{
              fontSize: '48px',
              fontWeight: '900',
              color: '#000',
              marginBottom: '12px',
              letterSpacing: '-1px'
            }}>
              BOOKING CONFIRMED!
            </h1>
            <p style={{
              fontSize: '20px',
              fontWeight: 'bold',
              color: '#000'
            }}>
              Get ready for an amazing experience 🎉
            </p>
          </div>

          {/* Content */}
          <div style={{ padding: '32px' }}>
            {/* Booking Number */}
            <div style={{
              background: '#ec4899',
              border: '4px solid #000',
              padding: '32px',
              textAlign: 'center',
              marginBottom: '32px',
              boxShadow: '4px 4px 0 rgba(0,0,0,1)'
            }}>
              <p style={{
                fontSize: '14px',
                fontWeight: 'bold',
                color: '#000',
                marginBottom: '12px',
                textTransform: 'uppercase',
                letterSpacing: '1px'
              }}>
                BOOKING REFERENCE
              </p>
              <p style={{
                fontSize: '40px',
                fontWeight: '900',
                color: '#000',
                fontFamily: 'monospace',
                letterSpacing: '4px',
                marginBottom: '16px'
              }}>
                {result.bookingNumber}
              </p>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 20px',
                background: '#000',
                color: '#fff',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>
                <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                CONFIRMED
              </div>
            </div>

            {/* Experience Details */}
            {result.details && (
              <div>
                <h2 style={{
                  fontSize: '24px',
                  fontWeight: '900',
                  color: '#000',
                  marginBottom: '24px',
                  paddingBottom: '12px',
                  borderBottom: '4px solid #000',
                  textTransform: 'uppercase'
                }}>
                  EXPERIENCE DETAILS
                </h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Experience Name */}
                  <div style={{
                    background: '#fbbf24',
                    border: '3px solid #000',
                    padding: '20px',
                    boxShadow: '4px 4px 0 rgba(0,0,0,1)'
                  }}>
                    <p style={{
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: '#000',
                      marginBottom: '8px',
                      textTransform: 'uppercase'
                    }}>
                      EXPERIENCE
                    </p>
                    <p style={{
                      fontSize: '22px',
                      fontWeight: '900',
                      color: '#000'
                    }}>
                      {result.details.experience}
                    </p>
                  </div>

                  {/* Date & Time */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: window.innerWidth >= 768 ? '1fr 1fr' : '1fr',
                    gap: '16px'
                  }}>
                    <div style={{
                      background: '#fff',
                      border: '3px solid #000',
                      padding: '20px',
                      boxShadow: '4px 4px 0 rgba(0,0,0,1)'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '8px'
                      }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          background: '#22d3ee',
                          border: '2px solid #000',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <svg style={{ width: '18px', height: '18px', color: '#000' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <p style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>DATE</p>
                      </div>
                      <p style={{ fontSize: '18px', fontWeight: '900', color: '#000' }}>
                        {formatDate(result.details.date)}
                      </p>
                    </div>
                    
                    <div style={{
                      background: '#fff',
                      border: '3px solid #000',
                      padding: '20px',
                      boxShadow: '4px 4px 0 rgba(0,0,0,1)'
                    }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        marginBottom: '8px'
                      }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          background: '#10b981',
                          border: '2px solid #000',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <svg style={{ width: '18px', height: '18px', color: '#000' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <p style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>TIME</p>
                      </div>
                      <p style={{ fontSize: '18px', fontWeight: '900', color: '#000' }}>
                        {formatTime(result.details.time)}
                      </p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div style={{
                    background: '#e0e7ff',
                    border: '3px solid #000',
                    padding: '24px',
                    boxShadow: '4px 4px 0 rgba(0,0,0,1)'
                  }}>
                    <p style={{
                      fontSize: '12px',
                      fontWeight: 'bold',
                      color: '#000',
                      marginBottom: '16px',
                      textTransform: 'uppercase'
                    }}>
                      CONTACT INFORMATION
                    </p>
                    <p style={{
                      fontSize: '20px',
                      fontWeight: '900',
                      color: '#000',
                      marginBottom: '12px'
                    }}>
                      {result.details.user.name}
                    </p>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginBottom: '8px',
                      fontSize: '14px',
                      fontWeight: '600'
                    }}>
                      <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {result.details.user.email}
                    </div>
                    {result.details.user.phone && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '14px',
                        fontWeight: '600'
                      }}>
                        <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {result.details.user.phone}
                      </div>
                    )}
                  </div>

                  {/* Payment Summary */}
                  <div style={{
                    background: '#d1fae5',
                    border: '3px solid #000',
                    padding: '24px',
                    boxShadow: '4px 4px 0 rgba(0,0,0,1)'
                  }}>
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '16px'
                    }}>
                      <div>
                        <p style={{
                          fontSize: '12px',
                          fontWeight: 'bold',
                          color: '#000',
                          marginBottom: '8px',
                          textTransform: 'uppercase'
                        }}>
                          TOTAL PAID
                        </p>
                        <p style={{
                          fontSize: '36px',
                          fontWeight: '900',
                          color: '#000'
                        }}>
                          {formatPrice(result.details.finalPrice)}
                        </p>
                      </div>
                      <div style={{
                        width: '48px',
                        height: '48px',
                        background: '#10b981',
                        border: '3px solid #000',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <svg style={{ width: '28px', height: '28px', color: '#fff' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                    {result.details.discount > 0 && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '16px',
                        borderTop: '2px solid #000'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span style={{
                            padding: '6px 14px',
                            background: '#10b981',
                            color: '#fff',
                            fontSize: '12px',
                            fontWeight: 'bold',
                            border: '2px solid #000'
                          }}>
                            SAVED
                          </span>
                          <span style={{ fontSize: '14px', fontWeight: 'bold' }}>Discount Applied</span>
                        </div>
                        <span style={{ fontSize: '20px', fontWeight: '900' }}>
                          -{formatPrice(result.details.discount)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Email Notice */}
            <div style={{
              background: '#dbeafe',
              border: '3px solid #000',
              padding: '20px',
              display: 'flex',
              gap: '16px',
              marginTop: '32px',
              boxShadow: '4px 4px 0 rgba(0,0,0,1)'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: '#000',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <svg style={{ width: '24px', height: '24px', color: '#fff' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p style={{
                  fontSize: '16px',
                  fontWeight: 'bold',
                  color: '#000',
                  marginBottom: '4px'
                }}>
                  CONFIRMATION EMAIL SENT
                </p>
                <p style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#1e40af'
                }}>
                  We've sent a detailed confirmation to <strong>{result.details?.user.email}</strong>
                </p>
              </div>
            </div>

            {/* Actions */}
            <div style={{
              display: 'flex',
              flexDirection: window.innerWidth >= 640 ? 'row' : 'column',
              gap: '16px',
              marginTop: '32px'
            }}>
              <button
                onClick={() => {
                  sessionStorage.removeItem('bookingResult');
                  router.push('/');
                }}
                style={{
                  flex: 1,
                  background: '#000',
                  color: '#fff',
                  padding: '16px 32px',
                  border: '4px solid #000',
                  fontWeight: 'bold',
                  fontSize: '16px',
                  cursor: 'pointer',
                  boxShadow: '4px 4px 0 rgba(0,0,0,1)',
                  transition: 'all 0.1s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
                onMouseDown={(e) => {
                  e.currentTarget.style.transform = 'translate(4px, 4px)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onMouseUp={(e) => {
                  e.currentTarget.style.transform = 'translate(0, 0)';
                  e.currentTarget.style.boxShadow = '4px 4px 0 rgba(0,0,0,1)';
                }}
              >
                <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                BOOK ANOTHER
              </button>
              <button
                onClick={() => window.print()}
                style={{
                  flex: 1,
                  background: '#fff',
                  color: '#000',
                  padding: '16px 32px',
                  border: '4px solid #000',
                  fontWeight: 'bold',
                  fontSize: '16px',
                  cursor: 'pointer',
                  boxShadow: '4px 4px 0 rgba(0,0,0,1)',
                  transition: 'all 0.1s',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
                onMouseDown={(e) => {
                  e.currentTarget.style.transform = 'translate(4px, 4px)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
                onMouseUp={(e) => {
                  e.currentTarget.style.transform = 'translate(0, 0)';
                  e.currentTarget.style.boxShadow = '4px 4px 0 rgba(0,0,0,1)';
                }}
              >
                <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                PRINT
              </button>
            </div>
          </div>
        </div>

        {/* Help Section */}
        <div style={{
          textAlign: 'center',
          marginTop: '32px'
        }}>
          <p style={{
            fontSize: '16px',
            fontWeight: 'bold',
            color: '#4b5563',
            marginBottom: '8px'
          }}>
            Need help with your booking?
          </p>
          <a
            href="/support"
            style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: '#000',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
              textDecorationThickness: '2px'
            }}
          >
            CONTACT SUPPORT →
          </a>
        </div>
      </div>
    </div>
  );
}