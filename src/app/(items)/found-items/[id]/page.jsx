'use client';

import { useFoundItemById } from '@/hooks/items/useFoundItemById';
import { useParams, useRouter } from 'next/navigation';
import { Calendar, MapPin, Tag, Clock, ArrowLeft, Package } from 'lucide-react';
import { useState } from 'react';
import ApplyClaim from '@/components/custom/forms/ApplyClaim';

export default function FoundItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { item, loading, error } = useFoundItemById(params.id);
  const [isClaimFormOpen, setIsClaimFormOpen] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
        <div className="text-center">
          <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-green-500 border-t-transparent"></div>
          <p className="text-gray-600">Loading item details...</p>
        </div>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 to-green-100">
        <div className="rounded-lg bg-red-50 p-6 text-center">
          <p className="text-red-600">Error: {error || 'Item not found'}</p>
          <button
            onClick={() => router.back()}
            className="mt-4 rounded-lg bg-red-600 px-6 py-2 text-white hover:bg-red-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 px-4 py-8">
      <div className="mx-auto max-w-5xl">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-6 flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="font-medium">Back to Found Items</span>
        </button>

        {/* Main Content Card */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">
          {/* Header Section */}
          <div className="border-b bg-gradient-to-r from-green-500 to-green-600 px-8 py-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="mb-2 text-3xl font-bold text-white">
                  {item.title}
                </h1>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 backdrop-blur-sm">
                  <Tag className="h-4 w-4 text-white" />
                  <span className="font-semibold text-white">{item.category}</span>
                </div>
              </div>
              <button 
                onClick={() => setIsClaimFormOpen(true)}
                className="rounded-lg bg-white px-6 py-3 font-semibold text-green-600 shadow-lg transition-all hover:bg-green-50 hover:shadow-xl"
              >
                Apply For Claim
              </button>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid gap-8 p-8 lg:grid-cols-2">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl bg-gray-100 shadow-md">
                {item.photo_url ? (
                  <img
                    src={`${process.env.NEXT_PUBLIC_BASE_URL}/${item.photo_url}`}
                    alt={item.title}
                    className="h-96 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-96 items-center justify-center">
                    <Package className="h-24 w-24 text-gray-400" />
                  </div>
                )}
              </div>
            </div>

            {/* Details Section */}
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h2 className="mb-3 text-xl font-bold text-gray-800">Description</h2>
                <p className="leading-relaxed text-gray-700">{item.description}</p>
              </div>

              {/* Information Cards */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold text-gray-800">Item Information</h2>
                
                {/* Location */}
                <div className="flex items-start gap-4 rounded-lg bg-green-50 p-4">
                  <div className="rounded-full bg-green-100 p-2">
                    <MapPin className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600">Location Found</p>
                    <p className="mt-1 text-gray-800">{item.location_hint}</p>
                  </div>
                </div>

                {/* Date Found */}
                <div className="flex items-start gap-4 rounded-lg bg-blue-50 p-4">
                  <div className="rounded-full bg-blue-100 p-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600">Date Found</p>
                    <p className="mt-1 text-gray-800">
                      {new Date(item.event_time).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>

                {/* Time Found */}
                <div className="flex items-start gap-4 rounded-lg bg-purple-50 p-4">
                  <div className="rounded-full bg-purple-100 p-2">
                    <Clock className="h-5 w-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600">Time Found</p>
                    <p className="mt-1 text-gray-800">
                      {new Date(item.event_time).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex items-start gap-4 rounded-lg bg-gray-50 p-4">
                  <div className="rounded-full bg-gray-100 p-2">
                    <Tag className="h-5 w-5 text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-600">Status</p>
                    <span className="mt-1 inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Posted Date */}
                <div className="rounded-lg border border-gray-200 bg-white p-4">
                  <p className="text-sm text-gray-500">
                    Posted on{' '}
                    {new Date(item.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="border-t bg-gray-50 px-8 py-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-gray-600">
                If this item belongs to you, please click the button to apply for a claim.
              </p>
              <button 
                onClick={() => setIsClaimFormOpen(true)}
                className="rounded-lg bg-green-600 px-8 py-3 font-semibold text-white shadow-md transition-all hover:bg-green-700 hover:shadow-lg"
              >
                Apply For Claim
              </button>
            </div>
          </div>
        </div>

        {/* Apply Claim Modal */}
        <ApplyClaim 
          itemId={params.id} 
          isOpen={isClaimFormOpen} 
          onClose={() => setIsClaimFormOpen(false)} 
        />
      </div>
    </div>
  );
}
