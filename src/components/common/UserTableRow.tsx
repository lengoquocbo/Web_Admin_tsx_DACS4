import React, { useState } from 'react';
import { Lock, Unlock, Trash2 } from 'lucide-react';
import Badge from '../common/Badge/Badge';
import type { User } from '../../api/types/user.types';

interface UserTableRowProps {
  user: User;
  onLock: (userId: string) => void;
  onUnlock: (userId: string) => void;
  onDelete: (userId: string) => void;
}

const UserTableRow: React.FC<UserTableRowProps> = ({
  user,
  onLock,
  onUnlock,
  onDelete,
}) => {
  const [isActionLoading, setIsActionLoading] = useState(false);

  const handleAction = async (action: () => void) => {
    setIsActionLoading(true);
    await action();
    setIsActionLoading(false);
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      {/* User Info */}
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
            {user.userName.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="font-semibold text-gray-900">{user.userName}</div>
            <div className="text-xs text-gray-500">{user.role || 'User'}</div>
          </div>
        </div>
      </td>

      {/* Email */}
      <td className="px-6 py-4">
        <span className="text-gray-600 text-sm">{user.email}</span>
      </td>

      {/* Status */}
      <td className="px-6 py-4">
        <Badge status={user.isLocked ? 'locked' : 'active'}>
          {user.isLocked ? 'Locked' : 'Active'}
        </Badge>
      </td>

      {/* Actions */}
      <td className="px-6 py-4">
        <div className="flex items-center justify-end gap-2">
          {user.isLocked ? (
            <button
              onClick={() => handleAction(() => onUnlock(user.userId))}
              disabled={isActionLoading}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Unlock User"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock</span>
            </button>
          ) : (
            <button
              onClick={() => handleAction(() => onLock(user.userId))}
              disabled={isActionLoading}
              className="inline-flex items-center gap-1.5 px-3 py-2 bg-red-100 text-red-700 rounded-lg text-sm font-medium hover:bg-red-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Lock User"
            >
              <Lock className="w-4 h-4" />
              <span>Lock</span>
            </button>
          )}

          <button
            onClick={() => handleAction(() => onDelete(user.userId))}
            disabled={isActionLoading}
            className="inline-flex items-center justify-center p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-red-100 hover:text-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            title="Delete User"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default UserTableRow;