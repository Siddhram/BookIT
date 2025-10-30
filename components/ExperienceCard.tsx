import Link from 'next/link';
import Image from 'next/image';
import { ExperienceListItem } from '@/lib/validations';

function formatPrice(price: number) {
  return price ? `₹${price.toLocaleString('en-IN')}` : '';
}

function formatDate(date: string | Date | undefined) {
  if (!date) return '';
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

interface ExperienceCardProps {
  experience: ExperienceListItem;
}

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  const imageUrl = experience.images[0]?.url || '/placeholder.svg';
  
  return (
    <Link href={`/experiences/${experience.id}`} className="block h-full">
      <article className="group bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 h-full flex flex-col">
        <div className="relative w-full aspect-[4/3] overflow-hidden">
          <Image
            src={imageUrl}
            alt={experience.images[0]?.alt || experience.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0" />
          {/* price pill */}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1.5 rounded-full text-sm font-semibold shadow">{formatPrice(experience.price)}</div>
          {/* rating badge */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 text-white px-2 py-1 rounded-full text-xs">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
            </svg>
            <span className="font-semibold">{experience.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
              {experience.title}
            </h3>
            <div className="hidden sm:flex items-center gap-1 shrink-0 ml-2 text-xs text-gray-500">
              {experience.nextAvailableDate && (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Next: {formatDate(experience.nextAvailableDate)}</span>
                </>
              )}
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {experience.shortDesc}
          </p>
          
          {experience.nextAvailableDate && (
            <div className="flex sm:hidden items-center text-xs text-gray-500">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Next: {formatDate(experience.nextAvailableDate)}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
