import React, { useState, useEffect, useMemo } from 'react';
import { UserPlus, RefreshCw, Users, UserCheck, UserX } from 'lucide-react';
import type { AxiosError } from 'axios';
import { userService } from '../api/services/user.service';
import type { User } from '../api/types/user.types';
import UserSearch from '../components/common/UserSearch';
import UserTable from '../components/common/UserTable';
import ConfirmDialog from '../components/common/ConfirmDialog';

const UserManagementPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    type: 'danger' | 'warning';
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
    type: 'warning',
  });

  // Fetch users
  const fetchUsers = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await userService.getAllUsers();
      if (response.isSuccess && response.data) {
        setUsers(response.data);
      }
    } catch (err) {
      const error = err as AxiosError<{ errorMessage: string }>;
      setError(error.response?.data?.errorMessage || 'Failed to load users');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Filter users
  const filteredUsers = useMemo(() => {
    if (!searchTerm) return users;
    
    const search = searchTerm.toLowerCase();
    return users.filter(
      (user) =>
        user.userName.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search)
    );
  }, [users, searchTerm]);

  // Stats
  const stats = useMemo(() => ({
    total: users.length,
    active: users.filter((u) => !u.isLocked).length,
    locked: users.filter((u) => u.isLocked).length,
  }), [users]);

  // Lock user
  const handleLockUser = (userId: string) => {
    const user = users.find((u) => u.userId === userId);
    setConfirmDialog({
      isOpen: true,
      title: 'Lock User',
      message: `Are you sure you want to lock "${user?.userName}"? They will not be able to login.`,
      type: 'warning',
      onConfirm: async () => {
        try {
          await userService.lockUser(userId);
          setUsers(
            users.map((u) =>
              u.userId === userId ? { ...u, isLocked: true } : u
            )
          );
        } catch (err) {
          const error = err as AxiosError<{ errorMessage: string }>;
          setError(error.response?.data?.errorMessage || 'Failed to lock user');
        } finally {
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        }
      },
    });
  };

  // Unlock user
  const handleUnlockUser = (userId: string) => {
    const user = users.find((u) => u.userId === userId);
    setConfirmDialog({
      isOpen: true,
      title: 'Unlock User',
      message: `Are you sure you want to unlock "${user?.userName}"?`,
      type: 'warning',
      onConfirm: async () => {
        try {
          await userService.unlockUser(userId);
          setUsers(
            users.map((u) =>
              u.userId === userId ? { ...u, isLocked: false } : u
            )
          );
        } catch (err) {
          const error = err as AxiosError<{ errorMessage: string }>;
          setError(error.response?.data?.errorMessage || 'Failed to unlock user');
        } finally {
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        }
      },
    });
  };

  // Delete user
  const handleDeleteUser = (userId: string) => {
    const user = users.find((u) => u.userId === userId);
    setConfirmDialog({
      isOpen: true,
      title: 'Delete User',
      message: `Are you sure you want to delete "${user?.userName}"? This action cannot be undone.`,
      type: 'danger',
      onConfirm: async () => {
        try {
          await userService.deleteUser(userId);
          setUsers(users.filter((u) => u.userId !== userId));
        } catch (err) {
          const error = err as AxiosError<{ errorMessage: string }>;
          setError(error.response?.data?.errorMessage || 'Failed to delete user');
        } finally {
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
        }
      },
    });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
          <p className="text-gray-600">Manage user accounts and permissions</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchUsers}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
          <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl">
            <UserPlus className="w-4 h-4" />
            <span>Add User</span>
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="flex items-center justify-between p-4 mb-6 bg-red-50 border border-red-200 rounded-lg text-red-700 animate-slideDown">
          <span>{error}</span>
          <button
            onClick={() => setError('')}
            className="text-red-700 hover:text-red-900 text-xl font-bold"
          >
            ×
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 font-medium mb-1">Total Users</div>
          <div className="text-3xl font-bold text-gray-900">{stats.total}</div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 font-medium mb-1">Active</div>
          <div className="text-3xl font-bold text-gray-900">{stats.active}</div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
              <UserX className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <div className="text-sm text-gray-600 font-medium mb-1">Locked</div>
          <div className="text-3xl font-bold text-gray-900">{stats.locked}</div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        {/* Search */}
        <div className="mb-6">
          <UserSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        {/* Table or Loading */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600">Loading users...</p>
          </div>
        ) : (
          <UserTable
            users={filteredUsers}
            onLock={handleLockUser}
            onUnlock={handleUnlockUser}
            onDelete={handleDeleteUser}
          />
        )}
      </div>

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        type={confirmDialog.type}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() =>
          setConfirmDialog((prev) => ({ ...prev, isOpen: false }))
        }
      />
    </div>
  );
};

export default UserManagementPage;