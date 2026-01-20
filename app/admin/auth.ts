// Admin access roles and authentication

export type AdminRole = 'super_admin' | 'admin' | 'viewer';

export interface AdminUser {
  id: string;
  email: string;
  role: AdminRole;
  name?: string;
}

// Role permissions
export const ROLE_PERMISSIONS = {
  super_admin: {
    canView: true,
    canEdit: true,
    canDelete: true,
    canManageUsers: true,
    canChangeStatus: true,
    canImport: true,
    canExport: true,
  },
  admin: {
    canView: true,
    canEdit: true,
    canDelete: false, // Admins cannot delete
    canManageUsers: false,
    canChangeStatus: true,
    canImport: true,
    canExport: true,
  },
  viewer: {
    canView: true,
    canEdit: false,
    canDelete: false,
    canManageUsers: false,
    canChangeStatus: false,
    canImport: false,
    canExport: true, // Viewers can export for reporting
  },
} as const;

/**
 * Check if user has permission for an action
 */
export function hasPermission(role: AdminRole, action: keyof typeof ROLE_PERMISSIONS.super_admin): boolean {
  return ROLE_PERMISSIONS[role][action];
}

/**
 * Check if action is restricted to Super Admin only
 */
export function isSuperAdminOnly(action: string): boolean {
  const superAdminOnlyActions = ['delete', 'manageUsers'];
  return superAdminOnlyActions.includes(action.toLowerCase());
}

/**
 * Get current user (mock implementation - replace with real auth)
 */
export function getCurrentUser(): AdminUser | null {
  // In production, get from session/auth token
  // For demo, return mock user
  if (typeof window !== 'undefined') {
    const storedRole = localStorage.getItem('admin_role') as AdminRole | null;
    if (storedRole) {
      return {
        id: 'demo-user',
        email: 'admin@demo.com',
        role: storedRole,
        name: 'Demo Admin',
      };
    }
  }
  return null;
}

/**
 * Check if current user is Super Admin
 */
export function isSuperAdmin(): boolean {
  const user = getCurrentUser();
  return user?.role === 'super_admin';
}

/**
 * Check if action requires Super Admin
 */
export function requiresSuperAdmin(action: string): boolean {
  return isSuperAdminOnly(action) && !isSuperAdmin();
}
