'use client';

import { useState } from 'react';
import { useApplyClaim } from '@/hooks/items/useApplyClaim';
import { X, Upload, CheckCircle, AlertCircle } from 'lucide-react';

export default function ApplyClaim({ itemId, isOpen, onClose }) {
  const { submitClaim, loading, error, success, resetState } = useApplyClaim();
  
  const [formData, setFormData] = useState({
    usn: '',
    approx_loss_time: '',
    hidden_detail: '',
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
    submitData.append('item_id', itemId);
    submitData.append('usn', formData.usn);
    submitData.append('approx_loss_time', formData.approx_loss_time);
    submitData.append('hidden_detail', formData.hidden_detail);
    
    if (selectedFile) {
      submitData.append('attachments_url', selectedFile);
    }

    try {
      await submitClaim(submitData);
      // Reset form on success
      setTimeout(() => {
        handleClose();
      }, 2000);
    } catch (err) {
      // Error is handled by the hook
      console.error('Claim submission error:', err);
    }
  };

  const handleClose = () => {
    setFormData({
      usn: '',
      approx_loss_time: '',
      hidden_detail: '',
    });
    setSelectedFile(null);
    setFilePreview(null);
    resetState();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-gradient-to-r from-green-500 to-green-600 px-6 py-4">
          <h2 className="text-2xl font-bold text-white">Apply for Claim</h2>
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
            <p className="font-semibold">Claim submitted successfully!</p>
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
            {/* Item ID (Non-editable) */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Item ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={itemId}
                disabled
                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-gray-600 cursor-not-allowed"
              />
              <p className="mt-1 text-xs text-gray-500">This field is auto-filled and cannot be edited</p>
            </div>

            {/* USN */}
            <div>
              <label htmlFor="usn" className="mb-2 block text-sm font-semibold text-gray-700">
                USN (University Serial Number) <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="usn"
                name="usn"
                value={formData.usn}
                onChange={handleInputChange}
                required
                placeholder="Enter your USN"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
            </div>

            {/* Approximate Loss Time */}
            <div>
              <label htmlFor="approx_loss_time" className="mb-2 block text-sm font-semibold text-gray-700">
                Approximate Loss Time <span className="text-red-500">*</span>
              </label>
              <input
                type="datetime-local"
                id="approx_loss_time"
                name="approx_loss_time"
                value={formData.approx_loss_time}
                onChange={handleInputChange}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
              <p className="mt-1 text-xs text-gray-500">When did you approximately lose this item?</p>
            </div>

            {/* Hidden Detail */}
            <div>
              <label htmlFor="hidden_detail" className="mb-2 block text-sm font-semibold text-gray-700">
                Hidden Detail <span className="text-red-500">*</span>
              </label>
              <textarea
                id="hidden_detail"
                name="hidden_detail"
                value={formData.hidden_detail}
                onChange={handleInputChange}
                required
                rows={4}
                placeholder="Provide a hidden detail only you would know about this item (e.g., unique marks, contents, etc.)"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-200"
              />
              <p className="mt-1 text-xs text-gray-500">
                This information will be used to verify your ownership
              </p>
            </div>

            {/* Attachments (Optional) */}
            <div>
              <label htmlFor="attachments_url" className="mb-2 block text-sm font-semibold text-gray-700">
                Attachments (Optional)
              </label>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <label
                    htmlFor="attachments_url"
                    className="flex cursor-pointer items-center gap-2 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-3 text-gray-600 transition-colors hover:border-green-500 hover:bg-green-50"
                  >
                    <Upload className="h-5 w-5" />
                    <span className="text-sm font-medium">
                      {selectedFile ? 'Change File' : 'Upload Image'}
                    </span>
                  </label>
                  <input
                    type="file"
                    id="attachments_url"
                    name="attachments_url"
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
              <p className="mt-1 text-xs text-gray-500">
                Upload proof of ownership or additional evidence (optional)
              </p>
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
              className="flex-1 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Submitting...' : success ? 'Submitted!' : 'Submit Claim'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
