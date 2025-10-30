'use client';

import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api-client';
import { ExperienceListItem } from '@/lib/validations';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();
  const [experiences, setExperiences] = useState<ExperienceListItem[]>([]);
  const [filteredExperiences, setFilteredExperiences] = useState<ExperienceListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Outdoor', 'Food', 'Photography', 'Workshops'];

  useEffect(() => {
    async function fetchExperiences() {
      try {
        const data = await apiClient.getExperiences();
        setExperiences(data);
        setFilteredExperiences(data);
      } catch (err) {
        setError('Failed to load experiences. Please try again later.');
        console.error('Error fetching experiences:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchExperiences();
  }, []);

  // Helper function to get themed placeholder image based on experience type
  const getPlaceholderImage = (title: string, desc: string) => {
    const text = (title + ' ' + desc).toLowerCase();
    
    if (text.includes('kayak') || text.includes('water')) {
      return 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop';
    }
    if (text.includes('wine') || text.includes('tasting')) {
      return 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=600&fit=crop';
    }
    if (text.includes('photo') || text.includes('camera')) {
      return 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=600&fit=crop';
    }
    if (text.includes('cooking') || text.includes('chef') || text.includes('culinary')) {
      return 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&h=600&fit=crop';
    }
    if (text.includes('art') || text.includes('paint') || text.includes('craft')) {
      return 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&h=600&fit=crop';
    }
    if (text.includes('city') || text.includes('tour') || text.includes('walk')) {
      return 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop';
    }
    if (text.includes('sunset') || text.includes('evening')) {
      return 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&h=600&fit=crop';
    }
    if (text.includes('adventure') || text.includes('outdoor') || text.includes('hike')) {
      return 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop';
    }
    
    // Default fallback
    return 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop';
  };

  useEffect(() => {
    let filtered = experiences;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(exp => 
        exp.title.toLowerCase().includes(query) ||
        exp.shortDesc.toLowerCase().includes(query)
      );
    }

    if (activeFilter !== 'All') {
      filtered = filtered.filter(exp => {
        const title = exp.title.toLowerCase();
        const desc = exp.shortDesc.toLowerCase();
        switch(activeFilter) {
          case 'Outdoor':
            return title.includes('kayak') || title.includes('hik') || desc.includes('outdoor');
          case 'Food':
            return title.includes('wine') || title.includes('cook') || title.includes('tasting') || desc.includes('food');
          case 'Photography':
            return title.includes('photo') || desc.includes('photo');
          case 'Workshops':
            return title.includes('class') || title.includes('tour') || desc.includes('learn');
          default:
            return true;
        }
      });
    }

    setFilteredExperiences(filtered);
  }, [searchQuery, activeFilter, experiences]);

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fef3c7'
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          border: '8px solid #000',
          borderTop: '8px solid #22d3ee',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <style>{`@keyframes spin { to { transform: rotate(360deg); }}`}</style>
      </div>
    );
  }

  if (error) {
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
          background: '#fff',
          border: '4px solid #000',
          padding: '40px',
          boxShadow: '8px 8px 0 rgba(0,0,0,1)',
          maxWidth: '450px',
          textAlign: 'center'
        }}>
          <div style={{ color: '#dc2626', fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' }}>
            ⚠️ {error}
          </div>
          <button
            onClick={() => window.location.reload()}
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
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translate(4px, 4px)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translate(0, 0)';
              e.currentTarget.style.boxShadow = '4px 4px 0 rgba(0,0,0,1)';
            }}
          >
            RELOAD PAGE
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#fef3c7' }}>
      {/* Hero Section */}
      <section style={{
        background: '#22d3ee',
        borderBottom: '8px solid #000',
        padding: '64px 20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute',
          top: '-128px',
          right: '-128px',
          width: '256px',
          height: '256px',
          background: '#ec4899',
          borderRadius: '50%',
          opacity: 0.5
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-96px',
          left: '-96px',
          width: '192px',
          height: '192px',
          background: '#fbbf24',
          borderRadius: '50%',
          opacity: 0.5
        }} />

        <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
          <div style={{
            display: 'flex',
            flexDirection: window.innerWidth >= 1024 ? 'row' : 'column',
            alignItems: window.innerWidth >= 1024 ? 'flex-end' : 'flex-start',
            justifyContent: 'space-between',
            gap: '32px'
          }}>
            <div style={{ maxWidth: '640px' }}>
              <div style={{
                display: 'inline-block',
                background: '#000',
                color: '#fff',
                padding: '4px 16px',
                marginBottom: '16px',
                border: '4px solid #000',
                boxShadow: '4px 4px 0 rgba(0,0,0,1)',
                transform: 'rotate(1deg)',
                fontSize: '14px',
                fontWeight: 'bold',
                letterSpacing: '0.05em'
              }}>
                EXPERIENCES
              </div>
              <h1 style={{
                fontSize: window.innerWidth >= 768 ? '72px' : '48px',
                fontWeight: '900',
                marginBottom: '16px',
                color: '#000',
                lineHeight: '0.95',
                letterSpacing: '-0.02em'
              }}>
                Discover.<br/>Book.<br/>Go.
              </h1>
              <p style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#000',
                maxWidth: '600px',
                background: '#fff',
                border: '4px solid #000',
                padding: '16px',
                boxShadow: '6px 6px 0 rgba(0,0,0,1)'
              }}>
                Curated activities and experiences designed for unforgettable moments.
              </p>
            </div>

            {/* Search Bar */}
            <div style={{ width: window.innerWidth >= 1024 ? '400px' : '100%' }}>
              <input
                type="text"
                placeholder="Search experiences..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  border: '4px solid #000',
                  background: '#fff',
                  boxShadow: '6px 6px 0 rgba(0,0,0,1)',
                  outline: 'none'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '64px 20px' }}>
        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{
            display: 'flex',
            flexDirection: window.innerWidth >= 768 ? 'row' : 'column',
            alignItems: window.innerWidth >= 768 ? 'center' : 'flex-start',
            justifyContent: 'space-between',
            gap: '24px',
            marginBottom: '24px'
          }}>
            <h2 style={{
              fontSize: '36px',
              fontWeight: '900',
              color: '#000',
              margin: 0
            }}>
              AVAILABLE EXPERIENCES
            </h2>
            <div style={{
              background: '#fff',
              border: '4px solid #000',
              padding: '8px 16px',
              boxShadow: '4px 4px 0 rgba(0,0,0,1)',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              {filteredExperiences.length} {filteredExperiences.length === 1 ? 'EXPERIENCE' : 'EXPERIENCES'}
            </div>
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 'bold', fontSize: '14px' }}>FILTER:</span>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                style={{
                  padding: '10px 20px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  border: '3px solid #000',
                  background: activeFilter === filter ? '#000' : '#fff',
                  color: activeFilter === filter ? '#fff' : '#000',
                  cursor: 'pointer',
                  boxShadow: activeFilter === filter ? 'none' : '3px 3px 0 rgba(0,0,0,1)',
                  transform: activeFilter === filter ? 'translate(3px, 3px)' : 'none',
                  transition: 'all 0.1s'
                }}
              >
                {filter.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {filteredExperiences.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '80px 20px',
            background: '#fff',
            border: '4px solid #000',
            boxShadow: '8px 8px 0 rgba(0,0,0,1)'
          }}>
            <div style={{
              background: '#ec4899',
              border: '4px solid #000',
              width: '96px',
              height: '96px',
              margin: '0 auto 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '4px 4px 0 rgba(0,0,0,1)'
            }}>
              <svg width="48" height="48" fill="none" stroke="#000" strokeWidth="3" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 style={{ fontSize: '28px', fontWeight: '900', color: '#000', marginBottom: '12px' }}>
              {searchQuery || activeFilter !== 'All' ? 'NO MATCHES FOUND' : 'NO EXPERIENCES YET'}
            </h3>
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#4b5563', maxWidth: '500px', margin: '0 auto' }}>
              {searchQuery || activeFilter !== 'All' ? 'Try adjusting your search or filters' : 'Check back soon for exciting new adventures!'}
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '32px'
          }}>
            {filteredExperiences.map((exp) => (
              <a
                key={exp.id}
                href={`/experiences/${exp.id}`}
                style={{
                  display: 'block',
                  background: '#fff',
                  border: '4px solid #000',
                  boxShadow: '6px 6px 0 rgba(0,0,0,1)',
                  transition: 'all 0.1s',
                  textDecoration: 'none',
                  color: 'inherit'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translate(-2px, -2px)';
                  e.currentTarget.style.boxShadow = '8px 8px 0 rgba(0,0,0,1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translate(0, 0)';
                  e.currentTarget.style.boxShadow = '6px 6px 0 rgba(0,0,0,1)';
                }}
              >
                <div style={{
                  width: '100%',
                  height: '240px',
                  overflow: 'hidden',
                  borderBottom: '4px solid #000',
                  background: '#f3f4f6'
                }}>
                  <img
                    src={getPlaceholderImage(exp.title, exp.shortDesc)}
                    alt={exp.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&h=600&fit=crop';
                    }}
                  />
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px'
                  }}>
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: '900',
                      color: '#000',
                      margin: 0
                    }}>
                      {exp.title}
                    </h3>
                    {exp.rating && (
                      <div style={{
                        background: '#fbbf24',
                        border: '2px solid #000',
                        padding: '4px 8px',
                        fontSize: '14px',
                        fontWeight: 'bold'
                      }}>
                        ⭐ {exp.rating.toFixed(1)}
                      </div>
                    )}
                  </div>
                  <p style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#4b5563',
                    margin: 0
                  }}>
                    {exp.shortDesc}
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px 64px' }}>
        <div style={{
          background: 'linear-gradient(to right, #ec4899, #fbbf24, #22d3ee)',
          border: '4px solid #000',
          padding: '48px 32px',
          boxShadow: '8px 8px 0 rgba(0,0,0,1)',
          textAlign: 'center'
        }}>
          <h3 style={{ fontSize: '32px', fontWeight: '900', color: '#000', marginBottom: '12px' }}>
            READY FOR AN ADVENTURE?
          </h3>
          <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#000', marginBottom: '24px' }}>
            Browse our curated collection and book your next unforgettable experience today!
          </p>
          <button
            style={{
              background: '#000',
              color: '#fff',
              padding: '16px 32px',
              border: '4px solid #000',
              fontWeight: '900',
              fontSize: '18px',
              cursor: 'pointer',
              boxShadow: '6px 6px 0 rgba(255,255,255,1)',
              transition: 'all 0.1s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '8px 8px 0 rgba(255,255,255,1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '6px 6px 0 rgba(255,255,255,1)';
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translate(6px, 6px)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translate(0, 0)';
              e.currentTarget.style.boxShadow = '6px 6px 0 rgba(255,255,255,1)';
            }}
           onClick={()=>{
            router.push('/');
           }}>
            EXPLORE NOW →
          </button>
        </div>
      </section>
    </div>
  );
}