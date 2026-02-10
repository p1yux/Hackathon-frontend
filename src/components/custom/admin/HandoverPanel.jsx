'use client';

import { useState } from 'react';
import { useFetchHandovers, useFetchHandoverById } from '@/hooks/admin/useFetchHandover';
import { useCreateHandover } from '@/hooks/admin/useCreateHandover';
import { 
  Package, 
  Calendar, 
  MapPin, 
  FileText,
  Plus,
  X,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

function CreateHandoverForm({ isOpen, onClose, onSuccess }) {
  const { createHandover, loading, error, success, resetState } = useCreateHandover();
  const [formData, setFormData] = useState({
    item_id: '',
    claim_id: '',
    handover_location: '',
    confirmation_note: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await createHandover({
        item_id: parseInt(formData.item_id),
        claim_id: parseInt(formData.claim_id),
        handover_location: formData.handover_location,
        confirmation_note: formData.confirmation_note,
      });
      
      setTimeout(() => {
        handleClose();
        onSuccess();
      }, 1500);
    } catch (err) {
      console.error('Handover creation error:', err);
    }
  };

  const handleClose = () => {
    setFormData({
      item_id: '',
      claim_id: '',
      handover_location: '',
      confirmation_note: '',
    });
    resetState();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b bg-gradient-to-r from-purple-500 to-purple-600 px-6 py-4">
          <h2 className="text-2xl font-medium text-white">Create Handover</h2>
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
            <p className="font-medium">Handover created successfully!</p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mx-6 mt-6 flex items-center gap-3 rounded-lg bg-red-50 p-4 text-red-800">
            <AlertCircle className="h-6 w-6" />
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-5">
            {/* Item ID */}
            <div>
              <label htmlFor="item_id" className="mb-2 block text-sm font-medium text-gray-700">
                Item ID <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="item_id"
                name="item_id"
                value={formData.item_id}
                onChange={handleInputChange}
                required
                placeholder="Enter item ID"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
            </div>

            {/* Claim ID */}
            <div>
              <label htmlFor="claim_id" className="mb-2 block text-sm font-medium text-gray-700">
                Claim ID <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                id="claim_id"
                name="claim_id"
                value={formData.claim_id}
                onChange={handleInputChange}
                required
                placeholder="Enter claim ID"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
            </div>

            {/* Handover Location */}
            <div>
              <label htmlFor="handover_location" className="mb-2 block text-sm font-medium text-gray-700">
                Handover Location <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="handover_location"
                name="handover_location"
                value={formData.handover_location}
                onChange={handleInputChange}
                required
                placeholder="Enter handover location"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
            </div>

            {/* Confirmation Note */}
            <div>
              <label htmlFor="confirmation_note" className="mb-2 block text-sm font-medium text-gray-700">
                Confirmation Note <span className="text-red-500">*</span>
              </label>
              <textarea
                id="confirmation_note"
                name="confirmation_note"
                value={formData.confirmation_note}
                onChange={handleInputChange}
                required
                rows={4}
                placeholder="Enter confirmation note"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || success}
              className="flex-1 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white transition-colors hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Creating...' : success ? 'Created!' : 'Create Handover'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function HandoverPanel() {
  const [selectedHandoverId, setSelectedHandoverId] = useState(null);
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false);
  
  const { handovers, loading: handoversLoading, error: handoversError, refetch } = useFetchHandovers();
  const { handover: selectedHandover, loading: handoverLoading } = useFetchHandoverById(selectedHandoverId);

  const handleCreateSuccess = () => {
    refetch();
  };

  if (handoversLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-purple-500 border-t-transparent"></div>
          <p className="text-gray-600">Loading handovers...</p>
        </div>
      </div>
    );
  }

  if (handoversError) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="rounded-lg bg-red-50 p-6 text-center">
          <p className="text-red-600">Error: {handoversError}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-medium text-gray-800">Handover Management</h1>
          <button
            onClick={() => setIsCreateFormOpen(true)}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-purple-700"
          >
            <Plus className="h-5 w-5" />
            Create Handover
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Handovers List */}
          <div className="space-y-4">
            <h2 className="text-xl font-medium text-gray-800">All Handovers ({handovers.length})</h2>
            
            {handovers.length === 0 ? (
              <div className="rounded-lg bg-white p-8 text-center shadow">
                <Package className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                <p className="text-gray-600">No handovers found</p>
              </div>
            ) : (
              <div className="space-y-3">
                {handovers.map((handover) => (
                  <div
                    key={handover.id}
                    onClick={() => setSelectedHandoverId(handover.id)}
                    className={`cursor-pointer rounded-lg bg-white p-4 shadow transition-all hover:shadow-md ${
                      selectedHandoverId === handover.id ? 'ring-2 ring-purple-500' : ''
                    }`}
                  >
                    <div className="mb-3 flex items-start justify-between">
                      <div>
                        <p className="mb-1 text-sm text-gray-500">Handover ID: {handover.id}</p>
                        <p className="font-medium text-gray-800">Item ID: {handover.item_id}</p>
                        <p className="text-sm text-gray-600">Claim ID: {handover.claim_id}</p>
                      </div>
                      <span className="rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
                        Completed
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <MapPin className="h-3 w-3" />
                      <span>{handover.handover_location}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(handover.handed_over_at).toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Handover Details */}
          <div className="sticky top-4">
            {selectedHandoverId ? (
              handoverLoading ? (
                <div className="flex items-center justify-center rounded-lg bg-white p-12 shadow">
                  <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-purple-500 border-t-transparent"></div>
                </div>
              ) : selectedHandover ? (
                <div className="rounded-lg bg-white p-6 shadow">
                  <h2 className="mb-4 text-xl font-medium text-gray-800">Handover Details</h2>

                  <div className="space-y-4">
                    {/* Handover ID */}
                    <div className="rounded-lg bg-gray-50 p-4">
                      <p className="mb-1 text-sm font-medium text-gray-600">Handover ID</p>
                      <p className="text-gray-800">{selectedHandover.id}</p>
                    </div>

                    {/* Item ID */}
                    <div className="rounded-lg bg-gray-50 p-4">
                      <p className="mb-1 text-sm font-medium text-gray-600">Item ID</p>
                      <p className="text-gray-800">{selectedHandover.item_id}</p>
                    </div>

                    {/* Claim ID */}
                    <div className="rounded-lg bg-gray-50 p-4">
                      <p className="mb-1 text-sm font-medium text-gray-600">Claim ID</p>
                      <p className="text-gray-800">{selectedHandover.claim_id}</p>
                    </div>

                    {/* Location */}
                    <div className="rounded-lg bg-purple-50 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-purple-600" />
                        <p className="text-sm font-medium text-gray-600">Handover Location</p>
                      </div>
                      <p className="text-gray-800">{selectedHandover.handover_location}</p>
                    </div>

                    {/* Confirmation Note */}
                    <div className="rounded-lg bg-gray-50 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <FileText className="h-4 w-4 text-gray-600" />
                        <p className="text-sm font-medium text-gray-600">Confirmation Note</p>
                      </div>
                      <p className="text-gray-800">{selectedHandover.confirmation_note}</p>
                    </div>

                    {/* Handed Over At */}
                    <div className="rounded-lg bg-gray-50 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-gray-600" />
                        <p className="text-sm font-medium text-gray-600">Handed Over At</p>
                      </div>
                      <p className="text-gray-800">
                        {new Date(selectedHandover.handed_over_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ) : null
            ) : (
              <div className="flex items-center justify-center rounded-lg bg-white p-12 shadow">
                <div className="text-center">
                  <Package className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                  <p className="text-gray-600">Select a handover to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Handover Modal */}
      <CreateHandoverForm
        isOpen={isCreateFormOpen}
        onClose={() => setIsCreateFormOpen(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
}
