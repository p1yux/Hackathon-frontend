'use client';

import { useFoundItems } from '@/hooks/items/useFoundItems';
import { useRouter } from 'next/navigation';
import { Calendar, MapPin, Package } from 'lucide-react';

export default function FoundSection() {
  const { items, loading, error } = useFoundItems();
  const router = useRouter();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-green-500 border-t-transparent"></div>
          <p className="text-gray-600">Loading found items...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="rounded-lg bg-red-50 p-6 text-center">
          <p className="text-red-600">Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 px-4 py-12">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-4xl font-bold text-gray-800">Found Items</h1>
          <p className="text-gray-600">
            Browse items that have been found and reported
          </p>
        </div>

        {/* Items Grid */}
        {items.length === 0 ? (
          <div className="rounded-lg bg-white p-12 text-center shadow-md">
            <Package className="mx-auto mb-4 h-16 w-16 text-gray-400" />
            <p className="text-xl text-gray-600">No found items reported yet</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="group overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-48 w-full overflow-hidden bg-gray-200">
                  {item.photo_url ? (
                    <img
                      src={`${process.env.NEXT_PUBLIC_BASE_URL}/${item.photo_url}`}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Package className="h-16 w-16 text-gray-400" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Category Badge */}
                  <span className="mb-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-600">
                    {item.category}
                  </span>

                  {/* Title */}
                  <h3 className="mb-2 line-clamp-2 text-lg font-bold text-gray-800">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mb-4 line-clamp-3 text-sm text-gray-600">
                    {item.description}
                  </p>

                  {/* Meta Info */}
                  <div className="space-y-2 border-t pt-3">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <MapPin className="h-4 w-4" />
                      <span className="line-clamp-1">{item.location_hint}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(item.event_time).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button 
                    onClick={() => router.push(`/found-items/${item.id}`)}
                    className="mt-4 w-full rounded-lg bg-green-500 py-2 font-semibold text-white transition-colors hover:bg-green-600"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
