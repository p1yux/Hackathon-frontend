'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Search, Plus } from 'lucide-react';
import { useState } from 'react';
import ItemsCreate from '@/components/custom/forms/ItemsCreate';

export default function HomeSection() {
  const router = useRouter();
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results or filter items
      console.log('Searching for:', searchQuery);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/home/bg-img.jpeg"
          alt="University Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex min-h-screen flex-col px-4 py-8">
        {/* Top Bar */}
        <div className="mb-auto flex items-start justify-between">
          {/* Logo - Top Left with Glass Background */}
          <div className="flex-shrink-0 rounded-2xl bg-white/80 backdrop-blur-md p-4 shadow-lg">
            <Image
              src="/logo.png"
              alt="University Logo"
              width={120}
              height={120}
              className="drop-shadow-sm"
            />
          </div>

          {/* Create Item Button - Top Right */}
          <button
            onClick={() => setIsCreateFormOpen(true)}
            className="flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-blue-600 shadow-lg transition-all hover:bg-blue-50 hover:shadow-xl"
          >
            <Plus className="h-5 w-5" />
            Create Item
          </button>
        </div>

        {/* Center Content */}
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-3xl">
            {/* Main Content Card */}
            <div className="rounded-2xl bg-white/90 backdrop-blur-md px-6 py-8 shadow-2xl">
              {/* Title Section */}
              <div className="mb-6 text-center">
                <h1 className="mb-1 text-4xl font-medium text-gray-800">
                  Lost & Found
                </h1>
                <p className="text-lg text-gray-600">
                  Dayananda Sagar University
                </p>
              </div>

              {/* Search Bar */}
              <div className="mb-8">
                <form onSubmit={handleSearch} className="relative">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search for lost items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-full bg-white/80 py-3 pl-12 pr-6 text-gray-700 shadow-md outline-none transition-all focus:bg-white focus:shadow-lg focus:ring-2 focus:ring-blue-300"
                  />
                </form>
              </div>

              {/* Action Cards */}
              <div className="grid gap-5 md:grid-cols-2">
                {/* Lost Something Card */}
                <div className="group rounded-xl bg-gradient-to-br from-blue-400 to-blue-500 p-5 shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                  <div className="mb-3 flex items-center gap-3">
                    {/* Backpack Icon */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/30 backdrop-blur-sm">
                      <svg
                        className="h-10 w-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-medium text-white">
                        Lost Something?
                      </h2>
                    </div>
                  </div>
                  <p className="mb-4 text-sm text-white/90">
                    Browse items that have been reported as lost
                  </p>
                  <button 
                    onClick={() => router.push('/lost-items')}
                    className="w-full rounded-full bg-white/90 py-2.5 font-medium text-blue-600 shadow-md transition-all hover:bg-white hover:shadow-lg"
                  >
                    Show Lost Items
                  </button>
                </div>

                {/* Found Something Card */}
                <div className="group rounded-xl bg-gradient-to-br from-green-400 to-green-500 p-5 shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                  <div className="mb-3 flex items-center gap-3">
                    {/* Bag Icon */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/30 backdrop-blur-sm">
                      <svg
                        className="h-10 w-10 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-medium text-white">
                        Found Something?
                      </h2>
                    </div>
                  </div>
                  <p className="mb-4 text-sm text-white/90">
                    Browse items that have been found and reported
                  </p>
                  <button 
                    onClick={() => router.push('/found-items')}
                    className="w-full rounded-full bg-white/90 py-2.5 font-medium text-green-600 shadow-md transition-all hover:bg-white hover:shadow-lg"
                  >
                    Show Found Items
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Item Modal */}
      <ItemsCreate 
        isOpen={isCreateFormOpen} 
        onClose={() => setIsCreateFormOpen(false)} 
      />
    </div>
  );
}
