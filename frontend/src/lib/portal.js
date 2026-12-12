import { DEPARTMENTS } from '../data/departments';

export const STATUS_ORDER = ['SUBMITTED', 'UNDER_REVIEW', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CANCELLED'];
export const PRIORITY_ORDER = ['LOW', 'MEDIUM', 'HIGH', 'URGENT'];
export const CATEGORY_ORDER = ['ACADEMIC', 'FINANCIAL', 'WELLBEING', 'ACCESSIBILITY', 'ACCOMMODATION', 'OTHER'];
export const PAGE_SIZE = 8;

export const STATUS_META = {
  SUBMITTED: { label: 'Submitted', badge: 'bg-sky-50 text-sky-700 border-sky-100', dot: 'bg-sky-500', color: '#0ea5e9' },
  UNDER_REVIEW: { label: 'Under review', badge: 'bg-amber-50 text-amber-700 border-amber-100', dot: 'bg-amber-500', color: '#f59e0b' },
  ASSIGNED: { label: 'Assigned', badge: 'bg-indigo-50 text-indigo-700 border-indigo-100', dot: 'bg-indigo-500', color: '#6366f1' },
  IN_PROGRESS: { label: 'In progress', badge: 'bg-violet-50 text-violet-700 border-violet-100', dot: 'bg-violet-500', color: '#8b5cf6' },
  RESOLVED: { label: 'Resolved', badge: 'bg-emerald-50 text-emerald-700 border-emerald-100', dot: 'bg-emerald-500', color: '#10b981' },
  CANCELLED: { label: 'Cancelled', badge: 'bg-slate-100 text-slate-600 border-slate-200', dot: 'bg-slate-400', color: '#94a3b8' },
};

export const PRIORITY_META = {
  LOW: { label: 'Low', badge: 'bg-emerald-50 text-emerald-700 border-emerald-100', dot: 'bg-emerald-500', color: '#10b981' },
  MEDIUM: { label: 'Medium', badge: 'bg-amber-50 text-amber-700 border-amber-100', dot: 'bg-amber-500', color: '#f59e0b' },
  HIGH: { label: 'High', badge: 'bg-orange-50 text-orange-700 border-orange-100', dot: 'bg-orange-500', color: '#f97316' },
  URGENT: { label: 'Urgent', badge: 'bg-rose-50 text-rose-700 border-rose-100', dot: 'bg-rose-500', color: '#f43f5e' },
};

const FALLBACK_META = {
  label: 'Unknown',
  badge: 'bg-slate-100 text-slate-600 border-slate-200',
  dot: 'bg-slate-400',
  color: '#94a3b8',
};

export function formatStatus(value) {
  if (!value) return '';
  return value.replaceAll('_', ' ').toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
}

export function statusMeta(value) {
  return STATUS_META[value] || { ...FALLBACK_META, label: formatStatus(value) || FALLBACK_META.label };
}

export function priorityMeta(value) {
  return PRIORITY_META[value] || { ...FALLBACK_META, label: formatStatus(value) || FALLBACK_META.label };
}

export function categoryDepartment(key) {
  return DEPARTMENTS.find((d) => d.key === key) || null;
}

export function categoryLabel(key) {
  return categoryDepartment(key)?.name || formatStatus(key) || 'Uncategorised';
}

export function categoryColor(key) {
  return categoryDepartment(key)?.color || '#94a3b8';
}

export function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function timeAgo(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  const diff = Date.now() - d.getTime();
  if (diff < 0) return formatDate(iso);
  const minutes = Math.round(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(iso);
}

export function initials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p.charAt(0).toUpperCase()).join('') || '?';
}

export function roleHome(role) {
  if (role === 'ADMIN') return '/admin/dashboard';
  if (role === 'STAFF') return '/staff/dashboard';
  return '/dashboard';
}

export function roleLabel(role) {
  if (role === 'ADMIN') return 'Administrator';
  if (role === 'STAFF') return 'Staff';
  return 'Student';
}

export function sortRequests(list, sort = 'newest') {
  const copy = [...(list || [])];
  const byNewest = (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  const byOldest = (a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
  const priorityIndex = (value) => PRIORITY_ORDER.indexOf(value);
  switch (sort) {
    case 'oldest':
      return copy.sort(byOldest);
    case 'priority-desc':
      return copy.sort((a, b) => priorityIndex(b.priority) - priorityIndex(a.priority) || byNewest(a, b));
    case 'priority-asc':
      return copy.sort((a, b) => priorityIndex(a.priority) - priorityIndex(b.priority) || byNewest(a, b));
    case 'newest':
    default:
      return copy.sort(byNewest);
  }
}

export function statusDistribution(summary) {
  if (!summary) return [];
  const map = {
    SUBMITTED: summary.submittedRequests,
    UNDER_REVIEW: summary.underReviewRequests,
    ASSIGNED: summary.assignedRequests,
    IN_PROGRESS: summary.inProgressRequests,
    RESOLVED: summary.resolvedRequests,
    CANCELLED: summary.cancelledRequests,
  };
  return STATUS_ORDER.map((key) => ({ key, label: statusMeta(key).label, value: map[key] || 0, color: statusMeta(key).color }));
}

export function priorityDistribution(priories) {
  const byKey = new Map((priories || []).map((p) => [p.label, p.count]));
  return PRIORITY_ORDER.map((key) => ({
    key,
    label: priorityMeta(key).label,
    value: byKey.get(key) || 0,
    color: priorityMeta(key).color,
  }));
}

export function nextStatusFor(request) {
  if (!request) return 'UNDER_REVIEW';
  switch (request.status) {
    case 'SUBMITTED':
      return 'UNDER_REVIEW';
    case 'UNDER_REVIEW':
      return request.assignedDepartment ? 'ASSIGNED' : 'UNDER_REVIEW';
    case 'ASSIGNED':
      return 'IN_PROGRESS';
    case 'IN_PROGRESS':
      return 'RESOLVED';
    case 'RESOLVED':
      return 'IN_PROGRESS';
    case 'CANCELLED':
      return 'UNDER_REVIEW';
    default:
      return 'UNDER_REVIEW';
  }
}
