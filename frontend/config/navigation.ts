import React from 'react';
import {
  Home,
  UsersRound,
  Store,
  Tractor,
  Bell,
  UserRound,
  Package,
  Sprout,
  GraduationCap,
  BookOpen,
  FileText,
  Landmark,
  FileSpreadsheet,
  CreditCard,
  LucideIcon,
} from 'lucide-react';
import { UserRole } from '../types/index';

export interface NavItem {
  id: string;
  labelKey: string;
  shortLabelKey?: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
  matchPrefixes?: string[];
  badge?: string;
}

/**
 * Centralized Role-Based Navigation Configuration
 *
 * Specifications:
 * 1. FARMER: Home, Labour, Marketplace, Farm (Farm Services hub), Profile
 * 2. SELLER: Home, Products, Farmer Produce (Produce), Farm (Farm Services hub), Profile
 * 3. EXPERT: Home, Advisory, Consultations, Notifications, Profile
 * 4. STUDENT: Home, Learning, Resources, Notifications, Profile
 * 5. GOVERNMENT: Home, Schemes, Reports, Notifications, Profile
 */

export const navigationConfig: Record<string, NavItem[]> = {
  farmer: [
    { id: 'home', labelKey: 'nav.home', href: '/dashboard', icon: Home, exact: true },
    { id: 'labour', labelKey: 'nav.labour', href: '/dashboard/labour', icon: UsersRound },
    { id: 'marketplace', labelKey: 'nav.marketplace', href: '/dashboard/marketplace', icon: Store },
    {
      id: 'farm',
      labelKey: 'nav.farm',
      href: '/dashboard/farm-services',
      icon: Tractor,
      matchPrefixes: ['/dashboard/farm-services', '/dashboard/farm', '/dashboard/machinery'],
    },
    { id: 'profile', labelKey: 'nav.profile', href: '/dashboard/profile', icon: UserRound },
  ],
  seller: [
    { id: 'home', labelKey: 'nav.home', href: '/dashboard', icon: Home, exact: true },
    {
      id: 'products',
      labelKey: 'nav.products',
      href: '/dashboard/seller/products',
      icon: Package,
    },
    {
      id: 'produce',
      labelKey: 'nav.produceShort',
      shortLabelKey: 'nav.produceShort',
      href: '/dashboard/seller/leads',
      icon: Sprout,
    },
    {
      id: 'farm',
      labelKey: 'nav.farm',
      href: '/dashboard/seller/farm',
      icon: Tractor,
      matchPrefixes: [
        '/dashboard/seller/farm',
        '/dashboard/seller/equipment',
        '/dashboard/seller/land',
      ],
    },
    { id: 'profile', labelKey: 'nav.profile', href: '/dashboard/profile', icon: UserRound },
  ],
  expert: [
    { id: 'home', labelKey: 'nav.home', href: '/dashboard', icon: Home, exact: true },
    { id: 'crops', labelKey: 'dashboard.cropsTile', href: '/dashboard/crops', icon: Sprout },
    { id: 'consultations', labelKey: 'nav.consultations', href: '/dashboard/consultations', icon: GraduationCap },
    { id: 'notifications', labelKey: 'nav.notifications', href: '/dashboard/notifications', icon: Bell },
    { id: 'profile', labelKey: 'nav.profile', href: '/dashboard/profile', icon: UserRound },
  ],
  student: [
    { id: 'home', labelKey: 'nav.home', href: '/dashboard', icon: Home, exact: true },
    { id: 'learning', labelKey: 'nav.learning', href: '/dashboard/learning', icon: BookOpen },
    { id: 'resources', labelKey: 'nav.resources', href: '/dashboard/resources', icon: FileText },
    { id: 'notifications', labelKey: 'nav.notifications', href: '/dashboard/notifications', icon: Bell },
    { id: 'profile', labelKey: 'nav.profile', href: '/dashboard/profile', icon: UserRound },
  ],
  government: [
    { id: 'home', labelKey: 'nav.home', href: '/dashboard', icon: Home, exact: true },
    { id: 'schemes', labelKey: 'nav.schemes', href: '/dashboard/schemes', icon: Landmark },
    { id: 'reports', labelKey: 'nav.reports', href: '/dashboard/reports', icon: FileSpreadsheet },
    { id: 'notifications', labelKey: 'nav.notifications', href: '/dashboard/notifications', icon: Bell },
    { id: 'profile', labelKey: 'nav.profile', href: '/dashboard/profile', icon: UserRound },
  ],
  govt: [
    { id: 'home', labelKey: 'nav.home', href: '/dashboard', icon: Home, exact: true },
    { id: 'schemes', labelKey: 'nav.schemes', href: '/dashboard/schemes', icon: Landmark },
    { id: 'reports', labelKey: 'nav.reports', href: '/dashboard/reports', icon: FileSpreadsheet },
    { id: 'notifications', labelKey: 'nav.notifications', href: '/dashboard/notifications', icon: Bell },
    { id: 'profile', labelKey: 'nav.profile', href: '/dashboard/profile', icon: UserRound },
  ],
};

/**
 * Helper to determine if a sidebar / bottom navigation item is active for the current path.
 */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (item.exact) {
    return pathname === item.href;
  }
  if (item.matchPrefixes && item.matchPrefixes.length > 0) {
    return item.matchPrefixes.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );
  }
  return pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
}

/**
 * Helper to get role navigation items with fallback to farmer
 */
export function getNavigationForRole(role?: UserRole | string | null): NavItem[] {
  if (!role) return navigationConfig.farmer;
  const normalized = role.toLowerCase();
  return navigationConfig[normalized] || navigationConfig.farmer;
}
