'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useClaims, useClaimById } from '@/hooks/admin/useClaims';
import { useCheckClaim } from '@/hooks/admin/useCheckClaim';
import { 
  Lock, 
  Eye, 
  CheckCircle, 
  XCircle, 
  Calendar, 
  User, 
  FileText,
  Image as ImageIcon,
  AlertCircle,
  LogOut
} from 'lucide-react';

export default function MainPanel() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [selectedClaimId, setSelectedClaimId] = useState(null);
  
  const { claims, loading: claimsLoading, error: claimsError, refetch } = useClaims();
  const { claim: selectedClaim, loading: claimLoading } = useClaimById(selectedClaimId);
  const { approveClaim, rejectClaim, loading: actionLoading, error: actionError, success: actionSuccess } = useCheckClaim();

  // Check session on mount
  useEffect(() => {
    const session = localStorage.getItem('admin_session');
    if (session) {
      const sessionData = JSON.parse(session);
      const expiryTime = new Date(sessionData.expiry);
      if (expiryTime > new Date()) {
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem('admin_session');
      }
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123';
    
    if (password === adminPassword) {
      const expiry = new Date();
      expiry.setDate(expiry.getDate() + 1); // 1 day session
      
      localStorage.setItem('admin_session', JSON.stringify({
        authenticated: true,
        expiry: expiry.toISOString()
      }));
      
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_session');
    setIsAuthenticated(false);
    setPassword('');
  };

  const handleApprove = async (claimId) => {
    try {
      await approveClaim(claimId);
      setTimeout(() => {
        setSelectedClaimId(null);
        refetch();
      }, 1500);
    } catch (err) {
      console.error('Approve error:', err);
    }
  };

  const handleReject = async (claimId) => {
    try {
      await rejectClaim(claimId);
      setTimeout(() => {
        setSelectedClaimId(null);
        refetch();
      }, 1500);
    } catch (err) {
      console.error('Reject error:', err);
    }
  };

  // Login Screen
  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 px-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
              <Lock className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-2xl font-medium text-gray-800">Admin Panel</h1>
            <p className="mt-2 text-gray-600">Enter password to access</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                required
              />
            </div>

            {authError && (
              <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-red-700">
                <AlertCircle className="h-5 w-5" />
                <span className="text-sm font-medium">{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition-colors hover:bg-blue-700"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Main Admin Panel
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="border-b bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-medium text-gray-800">Admin Panel - Claims Management</h1>
            <button
              onClick={() => router.push('/admin/handovers')}
              className="rounded-lg bg-purple-600 px-4 py-2 font-medium text-white transition-colors hover:bg-purple-700"
            >
              Handovers
            </button>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-medium text-white transition-colors hover:bg-red-700"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {claimsLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
              <p className="text-gray-600">Loading claims...</p>
            </div>
          </div>
        ) : claimsError ? (
          <div className="rounded-lg bg-red-50 p-6 text-center">
            <p className="text-red-600">Error: {claimsError}</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Claims List */}
            <div className="space-y-4">
              <h2 className="text-xl font-medium text-gray-800">All Claims ({claims.length})</h2>
              
              {claims.length === 0 ? (
                <div className="rounded-lg bg-white p-8 text-center shadow">
                  <FileText className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                  <p className="text-gray-600">No claims found</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {claims.map((claim) => (
                    <div
                      key={claim.id}
                      onClick={() => setSelectedClaimId(claim.id)}
                      className={`cursor-pointer rounded-lg bg-white p-4 shadow transition-all hover:shadow-md ${
                        selectedClaimId === claim.id ? 'ring-2 ring-blue-500' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <User className="h-4 w-4 text-gray-500" />
                            <span className="font-semibold text-gray-800">{claim.usn_id}</span>
                          </div>
                          <p className="mb-2 text-sm text-gray-600">Item ID: {claim.item_id}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <Calendar className="h-3 w-3" />
                            {new Date(claim.created_at).toLocaleDateString()}
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            claim.status === 'APPROVED'
                              ? 'bg-green-100 text-green-700'
                              : claim.status === 'REJECTED'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {claim.status}
                        </span>
                      </div>
                      <button className="mt-3 flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700">
                        <Eye className="h-4 w-4" />
                        View Details
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Claim Details */}
            <div className="sticky top-4">
              {selectedClaimId ? (
                claimLoading ? (
                  <div className="flex items-center justify-center rounded-lg bg-white p-12 shadow">
                    <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent"></div>
                  </div>
                ) : selectedClaim ? (
                  <div className="rounded-lg bg-white p-6 shadow">
                    <h2 className="mb-4 text-xl font-medium text-gray-800">Claim Details</h2>

                    {actionSuccess && (
                      <div className="mb-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-700">
                        <CheckCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">Action completed successfully!</span>
                      </div>
                    )}

                    {actionError && (
                      <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-red-700">
                        <AlertCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">{actionError}</span>
                      </div>
                    )}

                    <div className="space-y-4">
                      {/* USN */}
                      <div className="rounded-lg bg-gray-50 p-4">
                        <p className="mb-1 text-sm font-medium text-gray-600">USN</p>
                        <p className="text-gray-800">{selectedClaim.usn_id}</p>
                      </div>

                      {/* Item ID */}
                      <div className="rounded-lg bg-gray-50 p-4">
                        <p className="mb-1 text-sm font-medium text-gray-600">Item ID</p>
                        <p className="text-gray-800">{selectedClaim.item_id}</p>
                      </div>

                      {/* Approx Loss Time */}
                      <div className="rounded-lg bg-gray-50 p-4">
                        <p className="mb-1 text-sm font-medium text-gray-600">Approximate Loss Time</p>
                        <p className="text-gray-800">
                          {new Date(selectedClaim.approx_loss_time).toLocaleString()}
                        </p>
                      </div>

                      {/* Hidden Detail */}
                      <div className="rounded-lg bg-gray-50 p-4">
                        <p className="mb-1 text-sm font-medium text-gray-600">Hidden Detail</p>
                        <p className="text-gray-800">{selectedClaim.hidden_detail}</p>
                      </div>

                      {/* Attachment */}
                      {selectedClaim.attachments_url && (
                        <div className="rounded-lg bg-gray-50 p-4">
                          <p className="mb-2 text-sm font-medium text-gray-600">Attachment</p>
                          <img
                            src={`${process.env.NEXT_PUBLIC_BASE_URL}/${selectedClaim.attachments_url}`}
                            alt="Claim attachment"
                            className="h-48 w-full rounded-lg object-cover"
                          />
                        </div>
                      )}

                      {/* Status */}
                      <div className="rounded-lg bg-gray-50 p-4">
                        <p className="mb-1 text-sm font-medium text-gray-600">Status</p>
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                            selectedClaim.status === 'APPROVED'
                              ? 'bg-green-100 text-green-700'
                              : selectedClaim.status === 'REJECTED'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {selectedClaim.status}
                        </span>
                      </div>

                      {/* Created At */}
                      <div className="rounded-lg bg-gray-50 p-4">
                        <p className="mb-1 text-sm font-medium text-gray-600">Submitted On</p>
                        <p className="text-gray-800">
                          {new Date(selectedClaim.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {selectedClaim.status === 'PENDING' && (
                      <div className="mt-6 flex gap-3">
                        <button
                          onClick={() => handleReject(selectedClaim.id)}
                          disabled={actionLoading}
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-600 py-3 font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <XCircle className="h-5 w-5" />
                          Reject
                        </button>
                        <button
                          onClick={() => handleApprove(selectedClaim.id)}
                          disabled={actionLoading}
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 py-3 font-medium text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <CheckCircle className="h-5 w-5" />
                          Approve
                        </button>
                      </div>
                    )}
                  </div>
                ) : null
              ) : (
                <div className="flex items-center justify-center rounded-lg bg-white p-12 shadow">
                  <div className="text-center">
                    <Eye className="mx-auto mb-3 h-12 w-12 text-gray-400" />
                    <p className="text-gray-600">Select a claim to view details</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
