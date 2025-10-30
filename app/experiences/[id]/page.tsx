'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import LoadingSpinner from '@/components/LoadingSpinner';
import DatePicker from '@/components/DatePicker';
import SlotSelector from '@/components/SlotSelector';
import Button from '@/components/Button';
import { apiClient } from '@/lib/api-client';
import { ExperienceDetail } from '@/lib/validations';
import { formatPrice, formatDate } from '@/lib/utils';

export default function ExperienceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const experienceId = params?.id as string;

  const [experience, setExperience] = useState<ExperienceDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const getPlaceholderImage = (title: string, desc: string) => {
    const text = (title + ' ' + desc).toLowerCase();
    
    if (text.includes('surf')) {
      return 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80';
    }
    if (text.includes('kayak') || text.includes('paddle')) {
      return 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80';
    }
    if (text.includes('wine') || text.includes('tasting')) {
      return 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80';
    }
    if (text.includes('photo') || text.includes('camera')) {
      return 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80';
    }
    if (text.includes('cooking') || text.includes('chef') || text.includes('culinary')) {
      return 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80';
    }
    if (text.includes('art') || text.includes('paint') || text.includes('craft')) {
      return 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80';
    }
    if (text.includes('city') || text.includes('tour') || text.includes('walk')) {
      return 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80';
    }
    if (text.includes('hike') || text.includes('hiking') || text.includes('mountain')) {
      return 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80';
    }
    if (text.includes('sunset') || text.includes('evening')) {
      return 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=80';
    }
    
    return 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80';
  };

  const getThemedImages = (title: string, desc: string) => {
    const baseImage = getPlaceholderImage(title, desc);
    const text = (title + ' ' + desc).toLowerCase();
    
    const imageVariations = [baseImage];
    
    if (text.includes('surf')) {
      imageVariations.push(
        'https://images.unsplash.com/photo-1459262838948-3e2de6c1ec80?w=800&q=80',
        'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=80',
        'https://images.unsplash.com/photo-1414490929659-9a12b7e31907?w=800&q=80'
      );
    } else if (text.includes('kayak') || text.includes('paddle')) {
      imageVariations.push(
        'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&q=80',
        'https://images.unsplash.com/photo-1508873881324-c92a3fc536ba?w=800&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80'
      );
    } else if (text.includes('wine') || text.includes('tasting')) {
      imageVariations.push(
        'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800&q=80',
        'https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?w=800&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80'
      );
    } else if (text.includes('photo') || text.includes('camera')) {
      imageVariations.push(
        'https://images.unsplash.com/photo-1471341971476-ae15ff5dd4ea?w=800&q=80',
        'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=800&q=80',
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80'
      );
    } else if (text.includes('cooking') || text.includes('chef') || text.includes('culinary')) {
      imageVariations.push(
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&q=80'
      );
    } else if (text.includes('art') || text.includes('paint') || text.includes('craft')) {
      imageVariations.push(
        'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80',
        'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80',
        'https://images.unsplash.com/photo-1456086272160-b28b0645b729?w=800&q=80'
      );
    } else if (text.includes('city') || text.includes('tour') || text.includes('walk')) {
      imageVariations.push(
        'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80',
        'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800&q=80',
        'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80'
      );
    } else if (text.includes('hike') || text.includes('hiking') || text.includes('mountain')) {
      imageVariations.push(
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
        'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80'
      );
    } else {
      imageVariations.push(
        'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
        'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&q=80'
      );
    }
    
    return imageVariations.map((url, idx) => ({
      id: `themed-${idx}`,
      url,
      alt: `${title} - Image ${idx + 1}`,
      order: idx
    }));
  };

  useEffect(() => {
    async function fetchExperience() {
      try {
        const data = await apiClient.getExperience(experienceId);
        
        data.images = getThemedImages(data.title, data.shortDesc);
        
        setExperience(data);
        setTimeout(() => setIsVisible(true), 100);
      } catch (err) {
        setError('Failed to load experience details.');
        console.error('Error fetching experience:', err);
      } finally {
        setLoading(false);
      }
    }

    if (experienceId) {
      fetchExperience();
    }
  }, [experienceId]);

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setSelectedSlot(null);
    setSelectedTime(null);
  };

  const handleSlotSelect = (slotId: string, time: string) => {
    setSelectedSlot(slotId);
    setSelectedTime(time);
  };

  const handleBookNow = () => {
    if (experience && selectedDate && selectedSlot && selectedTime) {
      const bookingData = {
        experienceId: experience.id,
        experienceTitle: experience.title,
        price: experience.price,
        slotId: selectedSlot,
        date: selectedDate,
        time: selectedTime,
      };
      
      sessionStorage.setItem('bookingData', JSON.stringify(bookingData));
      router.push('/checkout');
    }
  };

  if (loading) {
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
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#4b5563' }}>
            Loading experience...
          </p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
      </div>
    );
  }

  if (error || !experience) {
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
          border: '4px solid #000',
          padding: '48px',
          boxShadow: '8px 8px 0 rgba(0,0,0,1)',
          maxWidth: '500px'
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 style={{
            fontSize: '32px',
            fontWeight: '900',
            color: '#000',
            marginBottom: '16px'
          }}>
            EXPERIENCE NOT FOUND
          </h1>
          <p style={{
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#4b5563',
            marginBottom: '32px'
          }}>
            {error || 'The experience you are looking for does not exist.'}
          </p>
          <button
            onClick={() => router.push('/')}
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
            BACK TO HOME
          </button>
        </div>
      </div>
    );
  }

  const selectedDateSlots = experience.slots.find(s => s.date === selectedDate);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fef3c7',
      padding: '32px 20px'
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto 32px'
      }}>
        <button
          onClick={() => router.push('/')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#fff',
            border: '3px solid #000',
            padding: '12px 24px',
            fontWeight: 'bold',
            fontSize: '14px',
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
          <svg style={{ width: '18px', height: '18px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          BACK TO EXPERIENCES
        </button>
      </div>

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: window.innerWidth >= 1024 ? '2fr 1fr' : '1fr',
        gap: '32px'
      }}>
        <div>
          <div style={{
            background: '#fff',
            border: '4px solid #000',
            overflow: 'hidden',
            boxShadow: '8px 8px 0 rgba(0,0,0,1)',
            marginBottom: '32px'
          }}>
            <div style={{
              position: 'relative',
              height: '400px',
              width: '100%',
              overflow: 'hidden',
              borderBottom: '4px solid #000'
            }}>
              <Image
                src={experience.images[mainImageIndex]?.url || '/placeholder.svg'}
                alt={experience.images[mainImageIndex]?.alt || experience.title}
                fill
                style={{
                  objectFit: 'cover'
                }}
                priority
              />
              <div style={{
                position: 'absolute',
                bottom: '16px',
                right: '16px',
                background: '#000',
                color: '#fff',
                padding: '8px 16px',
                fontSize: '14px',
                fontWeight: 'bold',
                border: '2px solid #000'
              }}>
                {mainImageIndex + 1} / {experience.images.length}
              </div>
            </div>
            {experience.images.length > 1 && (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '12px',
                padding: '16px'
              }}>
                  {experience.images.slice(0, 4).map((img, idx) => (
                    <div
                      key={img.id}
                      onClick={() => setMainImageIndex(idx)}
                      style={{
                        position: 'relative',
                        height: '80px',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        border: mainImageIndex === idx ? '3px solid #6366f1' : '3px solid transparent',
                        transition: 'all 0.3s ease',
                        transform: mainImageIndex === idx ? 'scale(1.05)' : 'scale(1)'
                      }}
                      onMouseEnter={(e) => {
                        if (mainImageIndex !== idx) {
                          e.currentTarget.style.transform = 'scale(1.1)';
                          e.currentTarget.style.border = '3px solid #a5b4fc';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (mainImageIndex !== idx) {
                          e.currentTarget.style.transform = 'scale(1)';
                          e.currentTarget.style.border = '3px solid transparent';
                        }
                      }}
                    >
                      <Image
                        src={img.url}
                        alt={img.alt || ''}
                        fill
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '2rem',
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 25px 70px rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
            }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                marginBottom: '1.5rem'
              }}>
                <h1 style={{
                  fontSize: '2.5rem',
                  fontWeight: '800',
                  color: '#1f2937',
                  marginBottom: '0.5rem',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  animation: 'fadeIn 1s ease-out'
                }}>
                  {experience.title}
                </h1>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  flexWrap: 'wrap'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                    padding: '0.5rem 1rem',
                    borderRadius: '12px',
                    animation: 'pulse 2s ease-in-out infinite'
                  }}>
                    <svg style={{ width: '20px', height: '20px', fill: 'white' }} viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    <span style={{
                      marginLeft: '0.5rem',
                      color: 'white',
                      fontWeight: '700',
                      fontSize: '1.125rem'
                    }}>
                      {experience.rating.toFixed(1)}
                    </span>
                  </div>
                  <div style={{
                    fontSize: '2rem',
                    fontWeight: '800',
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'float 3s ease-in-out infinite'
                  }}>
                    {formatPrice(experience.price)}
                  </div>
                </div>
              </div>

              <p style={{
                color: '#4b5563',
                lineHeight: '1.8',
                fontSize: '1.0625rem',
                marginBottom: '1.5rem',
                whiteSpace: 'pre-line'
              }}>
                {experience.description}
              </p>

              {experience.terms && (
                <div style={{
                  marginTop: '2rem',
                  paddingTop: '2rem',
                  borderTop: '2px solid #e5e7eb'
                }}>
                  <h3 style={{
                    fontWeight: '700',
                    color: '#1f2937',
                    marginBottom: '1rem',
                    fontSize: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{
                      display: 'inline-block',
                      width: '8px',
                      height: '8px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '50%',
                      animation: 'pulse 2s ease-in-out infinite'
                    }}></span>
                    Terms & Conditions
                  </h3>
                  <p style={{
                    fontSize: '0.9375rem',
                    color: '#6b7280',
                    whiteSpace: 'pre-line',
                    lineHeight: '1.6'
                  }}>
                    {experience.terms}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div style={{
            animation: isVisible ? 'slideInRight 0.8s ease-out' : 'none',
            opacity: isVisible ? 1 : 0
          }}>
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '2rem',
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              position: 'sticky',
              top: '100px',
              border: '2px solid transparent',
              backgroundImage: 'linear-gradient(white, white), linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundOrigin: 'border-box',
              backgroundClip: 'padding-box, border-box',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 25px 70px rgba(102, 126, 234, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.15)';
            }}>
              <h2 style={{
                fontSize: '1.75rem',
                fontWeight: '800',
                color: '#1f2937',
                marginBottom: '2rem',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Select Date & Time
              </h2>

              <div style={{ marginBottom: '2rem' }}>
                <DatePicker
                  slots={experience.slots}
                  selectedDate={selectedDate}
                  onDateSelect={handleDateSelect}
                />
              </div>

              {selectedDate && selectedDateSlots && (
                <div style={{
                  marginBottom: '2rem',
                  animation: 'scaleIn 0.4s ease-out'
                }}>
                  <SlotSelector
                    slots={selectedDateSlots.times}
                    selectedSlot={selectedSlot}
                    onSlotSelect={handleSlotSelect}
                  />
                </div>
              )}

              {selectedDate && selectedSlot && (
                <div style={{
                  background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  marginBottom: '2rem',
                  border: '2px solid #bae6fd',
                  animation: 'scaleIn 0.4s ease-out'
                }}>
                  <h3 style={{
                    fontWeight: '700',
                    color: '#0c4a6e',
                    marginBottom: '1rem',
                    fontSize: '1.125rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <span style={{ fontSize: '1.5rem' }}>✨</span>
                    Your Selection
                  </h3>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.75rem',
                    fontSize: '0.9375rem',
                    color: '#0e7490'
                  }}>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: '700' }}>📅 Date:</span>
                      <span>{formatDate(selectedDate)}</span>
                    </p>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: '700' }}>⏰ Time:</span>
                      <span>{selectedTime}</span>
                    </p>
                    <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: '700' }}>💰 Price:</span>
                      <span style={{ fontWeight: '800', fontSize: '1.125rem' }}>{formatPrice(experience.price)}</span>
                    </p>
                  </div>
                </div>
              )}

              <Button
                className="w-full"
                size="lg"
                disabled={!selectedDate || !selectedSlot}
                onClick={handleBookNow}
                style={{
                  background: selectedDate && selectedSlot 
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                    : '#d1d5db',
                  border: 'none',
                  color: 'white',
                  fontWeight: '700',
                  fontSize: '1.125rem',
                  padding: '1rem 2rem',
                  borderRadius: '16px',
                  cursor: selectedDate && selectedSlot ? 'pointer' : 'not-allowed',
                  transition: 'all 0.3s ease',
                  boxShadow: selectedDate && selectedSlot 
                    ? '0 10px 30px rgba(102, 126, 234, 0.4)' 
                    : 'none',
                  transform: 'scale(1)',
                  width: '100%'
                }}
                onMouseEnter={(e) => {
                  if (selectedDate && selectedSlot) {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(102, 126, 234, 0.5)';
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = selectedDate && selectedSlot 
                    ? '0 10px 30px rgba(102, 126, 234, 0.4)' 
                    : 'none';
                }}
              >
                {selectedDate && selectedSlot ? '🎉 Book Now' : '📅 Select Date & Time'}
              </Button>

              {!selectedDate && (
                <p style={{
                  fontSize: '0.875rem',
                  color: '#9ca3af',
                  textAlign: 'center',
                  marginTop: '1rem',
                  animation: 'fadeIn 1s ease-out'
                }}>
                  Please select a date and time to continue
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
  );
}