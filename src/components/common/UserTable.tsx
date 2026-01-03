import React from 'react';
import { Users as UsersIcon } from 'lucide-react';
import UserTableRow from './UserTableRow';
import type { User } from '../../api/types/user.types';

interface UserTableProps {
  users: User[];
  onLock: (userId: string) => void;
  onUnlock: (userId: string) => void;
  onDelete: (userId: string) => void;
}

const UserTable: React.FC<UserTableProps> = ({
  users,
  onLock,
  onUnlock,
  onDelete,
}) => {
  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 bg-white rounded-lg border-2 border-dashed border-gray-200">
        <UsersIcon className="w-16 h-16 text-gray-300 mb-4" />
        <p className="text-lg font-semibold text-gray-600 mb-2">No users found</p>
        <p className="text-sm text-gray-400">Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full bg-white">
        <thead>
          <tr className="bg-gray-50 border-b-2 border-gray-200">
            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              User
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <UserTableRow
              key={user.userId}
              user={user}
              onLock={onLock}
              onUnlock={onUnlock}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;