'use client';

import { useState } from 'react';
import { useCreateItem } from '@/hooks/items/useCreateItem';
import { X, Upload, CheckCircle, AlertCircle } from 'lucide-react';

export default function ItemsCreate({ isOpen, onClose }) {
  const { createItem, loading, error, success, resetState } = useCreateItem();
  
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    location_hint: '',
    event_time: '',
    status: 'LOST',
  });
  
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Create FormData for multipart/form-data
    const submitData = new FormData();
    submitData.append('title', formData.title);
    submitData.append('category', formData.category);
    submitData.append('description', formData.description);
    submitData.append('status', formData.status);
    
    if (formData.location_hint) {
      submitData.append('location_hint', formData.location_hint);
    }
    
    if (formData.event_time) {
      submitData.append('event_time', formData.event_time);
    }
    
    if (selectedFile) {
      submitData.append('photo_url', selectedFile);
    }

    try {
      await createItem(submitData);
      // Reset form on success
      setTimeout(() => {
        handleClose();
        // Reload page to show new item
        window.location.reload();
      }, 2000);
    } catch (err) {
      console.error('Item creation error:', err);
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      category: '',
      description: '',
      location_hint: '',
      event_time: '',
      status: 'LOST',
    });
    setSelectedFile(null);
    setFilePreview(null);
    resetState();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
          <h2 className="text-2xl font-bold text-white">Create New Item</h2>
          <button
            onClick={handleClose}
            className="rounded-full p-1 text-white transition-colors hover:bg-white/20"
            disabled={loading}
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mx-6 mt-6 flex items-center gap-3 rounded-lg bg-green-50 p-4 text-green-800">
            <CheckCircle className="h-6 w-6" />
            <p className="font-semibold">Item created successfully!</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mx-6 mt-6 flex items-center gap-3 rounded-lg bg-red-50 p-4 text-red-800">
            <AlertCircle className="h-6 w-6" />
            <p className="font-semibold">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-5">
            {/* Status Selection */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Item Status <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, status: 'LOST' }))}
                  className={`rounded-lg border-2 px-6 py-3 font-semibold transition-all ${
                    formData.status === 'LOST'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 bg-white text-gray-600 hover:border-blue-300'
                  }`}
                >
                  Lost Item
                </button>
                <button
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, status: 'FOUND' }))}
                  className={`rounded-lg border-2 px-6 py-3 font-semibold transition-all ${
                    formData.status === 'FOUND'
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-300 bg-white text-gray-600 hover:border-green-300'
                  }`}
                >
                  Found Item
                </button>
              </div>
            </div>

            {/* Title */}
            <div>
              <label htmlFor="title" className="mb-2 block text-sm font-semibold text-gray-700">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="Enter item title"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="mb-2 block text-sm font-semibold text-gray-700">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              >
                <option value="">Select a category</option>
                <option value="Electronics">Electronics</option>
                <option value="Clothing">Clothing</option>
                <option value="Books">Books</option>
                <option value="Accessories">Accessories</option>
                <option value="Documents">Documents</option>
                <option value="Keys">Keys</option>
                <option value="Bags">Bags</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="mb-2 block text-sm font-semibold text-gray-700">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows={4}
                placeholder="Provide a detailed description of the item"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label htmlFor="photo_url" className="mb-2 block text-sm font-semibold text-gray-700">
                Photo
              </label>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <label
                    htmlFor="photo_url"
                    className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-gray-600 transition-colors hover:border-blue-500 hover:bg-blue-50"
                  >
                    <Upload className="h-5 w-5" />
                    <span className="text-sm font-medium">
                      {selectedFile ? 'Change Photo' : 'Upload Photo'}
                    </span>
                  </label>
                  <input
                    type="file"
                    id="photo_url"
                    name="photo_url"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {selectedFile && (
                    <span className="text-sm text-gray-600">{selectedFile.name}</span>
                  )}
                </div>
                
                {/* Image Preview */}
                {filePreview && (
                  <div className="relative overflow-hidden rounded-lg border border-gray-200">
                    <img
                      src={filePreview}
                      alt="Preview"
                      className="h-48 w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFile(null);
                        setFilePreview(null);
                      }}
                      className="absolute right-2 top-2 rounded-full bg-red-500 p-1 text-white transition-colors hover:bg-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Location Hint */}
            <div>
              <label htmlFor="location_hint" className="mb-2 block text-sm font-semibold text-gray-700">
                Location Hint
              </label>
              <input
                type="text"
                id="location_hint"
                name="location_hint"
                value={formData.location_hint}
                onChange={handleInputChange}
                placeholder="Where was the item lost/found?"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            {/* Event Time */}
            <div>
              <label htmlFor="event_time" className="mb-2 block text-sm font-semibold text-gray-700">
                Date & Time
              </label>
              <input
                type="datetime-local"
                id="event_time"
                name="event_time"
                value={formData.event_time}
                onChange={handleInputChange}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
              <p className="mt-1 text-xs text-gray-500">When was the item lost/found?</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || success}
              className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Creating...' : success ? 'Created!' : 'Create Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
