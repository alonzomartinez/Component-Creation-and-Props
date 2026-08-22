import React from 'react';
import type { UserProfileCardProps } from '../../types';

/**
 * Displays user information with optional email, role, editing, and additional child content.
 * @param user - The user information to display.
 * @param showEmail - Controls whether the user's email is displayed.
 * @param showRole - Controls whether the user's role is displayed.
 * @param onEdit - Optional callback called with the user's ID.
 * @param children - Optional additional content displayed in the card. */

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  showEmail = false,
  showRole = false,
  onEdit,
  children,
}) => {
  return (
    <div className="p-6 border rounded-lg shadow-md bg-white">
      {user.avatarUrl && (
        <img
          src={user.avatarUrl}
          alt={`${user.name}'s avatar`}
          className="w-20 h-20 rounded-full object-cover mb-4"
        />
      )}

      <h2 className="text-xl font-semibold">
        {user.name}
      </h2>

      {showEmail && (
        <p className="text-gray-600 mt-2">
          {user.email}
        </p>
      )}

      {showRole && (
        <p className="text-gray-600 mt-1">
          {user.role}
        </p>
      )}

      {onEdit && (
        <button
          type="button"
          onClick={() => onEdit(user.id)}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Edit Profile
        </button>
      )}

      {children && (
        <div className="mt-4">
          {children}
        </div>
      )}
    </div>
  );
};
