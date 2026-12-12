import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, RefreshCw } from 'lucide-react';
import { staffService } from '../../services/staffService';
import { departmentService } from '../../services/departmentService';
import { getApiError } from '../../services/api';
import RequestDetailView from '../../components/portal/RequestDetailView';
import Modal from '../../components/portal/Modal';
import ConfirmDialog from '../../components/portal/ConfirmDialog';
import StatusBadge from '../../components/portal/StatusBadge';
import { useToast } from '../../components/portal/ToastProvider';
import { ErrorState, Skeleton } from '../../components/portal/States';
import { STATUS_ORDER, formatStatus, nextStatusFor, statusMeta } from '../../lib/portal';

export default function StaffRequestDetailPage() {
  const { id } = useParams();
  const toast = useToast();

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [departments, setDepartments] = useState(null);
  const [departmentsLoading, setDepartmentsLoading] = useState(false);
  const [assignOpen, setAssignOpen] = useState(false);
  const [assignDept, setAssignDept] = useState('');
  const [assignComment, setAssignComment] = useState('');
  const [assigning, setAssigning] = useState(false);

  const [statusOpen, setStatusOpen] = useState(false);
  const [statusValue, setStatusValue] = useState('');
  const [statusComment, setStatusComment] = useState('');
  const [statusSaving, setStatusSaving] = useState(false);
  const [confirmStatusOpen, setConfirmStatusOpen] = useState(false);
  const [pendingStatus, setPendingStatus] = useState('');

  const load = useCallback(async () => {
    const data = await staffService.getRequest(id);
    setRequest(data);
    return data;
  }, [id]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    staffService.getRequest(id)
      .then((data) => { if (active) setRequest(data); })
      .catch((err) => { if (active) setError(getApiError(err, 'Unable to load this request.')); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  const retry = async () => {
    setLoading(true);
    setError('');
    try {
      await load();
    } catch (err) {
      setError(getApiError(err, 'Unable to load this request.'));
    } finally {
      setLoading(false);
    }
  };

  const loadDepartments = async () => {
    if (departments) return;
    setDepartmentsLoading(true);
    try {
      const data = await departmentService.list();
      setDepartments(Array.isArray(data) ? data : []);
    } catch (err) {
      toast.error(getApiError(err, 'Unable to load departments right now.'));
    } finally {
      setDepartmentsLoading(false);
    }
  };

  const openAssign = () => {
    setAssignDept(request?.assignedDepartment?.id ? String(request.assignedDepartment.id) : '');
    setAssignComment('');
    setAssignOpen(true);
    loadDepartments();
  };

  const submitAssign = async (event) => {
    event.preventDefault();
    if (!assignDept) {
      toast.error('Please choose a department.');
      return;
    }
    setAssigning(true);
    try {
      const updated = await staffService.assign(id, {
        departmentId: Number(assignDept),
        comment: assignComment.trim() || undefined,
      });
      setRequest(updated);
      setAssignOpen(false);
      toast.success('Department assigned and the student timeline updated.');
    } catch (err) {
      toast.error(getApiError(err, 'Unable to assign this request.'));
    } finally {
      setAssigning(false);
    }
  };

  const openStatus = () => {
    setStatusValue(nextStatusFor(request));
    setStatusComment('');
    setStatusOpen(true);
  };

  const applyStatus = async (value) => {
    setStatusSaving(true);
    try {
      const updated = await staffService.updateStatus(id, {
        status: value,
        comment: statusComment.trim() || undefined,
      });
      setRequest(updated);
      setStatusOpen(false);
      setConfirmStatusOpen(false);
      setPendingStatus('');
      toast.success(`Status updated to ${formatStatus(value)}.`);
    } catch (err) {
      toast.error(getApiError(err, 'Unable to update the status.'));
    } finally {
      setStatusSaving(false);
    }
  };

  const submitStatus = (event) => {
    event.preventDefault();
    if (!statusValue) {
      toast.error('Please choose a status.');
      return;
    }
    if (statusValue === request.status) {
      toast.info('That is already the current status.');
      return;
    }
    if (statusValue === 'RESOLVED' || statusValue === 'CANCELLED') {
      setStatusOpen(false);
      setPendingStatus(statusValue);
      setConfirmStatusOpen(true);
      return;
    }
    applyStatus(statusValue);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-52 w-full rounded-3xl" />
        <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <Skeleton className="h-80 rounded-3xl" />
          <Skeleton className="h-80 rounded-3xl" />
        </div>
      </div>
    );
  }

  if (error && !request) {
    return <ErrorState message={error} onRetry={retry} />;
  }

  if (!request) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <RequestDetailView
        request={request}
        backTo="/staff/requests"
        backLabel="Back to request queue"
        actions={(
          <div className="space-y-6">
            <section className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-ink-900">Assignment</h2>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Building2 size={17} /></span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Route this request to the right department. Assigning a submitted or under-review request moves it to Assigned.
              </p>
              <div className="mt-4 rounded-2xl border border-slate-200/70 bg-white/70 p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Currently assigned</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">{request.assignedDepartment?.name || 'Not assigned yet'}</p>
              </div>
              <button type="button" onClick={openAssign} className="btn-primary mt-4 w-full">
                <Building2 size={16} /> {request.assignedDepartment ? 'Change department' : 'Assign department'}
              </button>
            </section>

            <section className="glass rounded-3xl p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-ink-900">Status</h2>
                <StatusBadge status={request.status} />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Move the request through the support flow. Each change is recorded on the student's timeline.
              </p>
              <button type="button" onClick={openStatus} className="btn-secondary mt-4 w-full">
                <RefreshCw size={16} /> Update status
              </button>
            </section>
          </div>
        )}
      />

      <Modal
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        title="Assign department"
        description="Choose the team that should own this request."
        footer={(
          <>
            <button type="button" className="btn-secondary" onClick={() => setAssignOpen(false)} disabled={assigning}>Cancel</button>
            <button type="submit" form="assign-form" className="btn-primary" disabled={assigning}>
              {assigning ? 'Assigning...' : 'Assign department'}
            </button>
          </>
        )}
      >
        <form id="assign-form" onSubmit={submitAssign} className="space-y-4">
          <div>
            <label className="label" htmlFor="assign-department">Department</label>
            <select
              id="assign-department"
              className="input"
              value={assignDept}
              onChange={(event) => setAssignDept(event.target.value)}
              disabled={departmentsLoading}
              required
            >
              <option value="">{departmentsLoading ? 'Loading departments...' : 'Select a department'}</option>
              {(departments || []).map((department) => (
                <option key={department.id} value={department.id}>{department.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="assign-comment">Note (optional)</label>
            <textarea
              id="assign-comment"
              className="input min-h-[96px] resize-y"
              maxLength={2000}
              value={assignComment}
              onChange={(event) => setAssignComment(event.target.value)}
              placeholder="Add context for the department..."
            />
            <p className="mt-1 text-right text-xs text-slate-400">{assignComment.length}/2000</p>
          </div>
        </form>
      </Modal>

      <Modal
        open={statusOpen}
        onClose={() => setStatusOpen(false)}
        title="Update status"
        description="Choose the new status and add an optional note for the student."
        footer={(
          <>
            <button type="button" className="btn-secondary" onClick={() => setStatusOpen(false)} disabled={statusSaving}>Cancel</button>
            <button type="submit" form="status-form" className="btn-primary" disabled={statusSaving}>
              {statusSaving ? 'Updating...' : 'Update status'}
            </button>
          </>
        )}
      >
        <form id="status-form" onSubmit={submitStatus} className="space-y-4">
          <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">Current status</p>
            <div className="mt-1.5"><StatusBadge status={request.status} /></div>
          </div>
          <div>
            <label className="label" htmlFor="status-value">New status</label>
            <select
              id="status-value"
              className="input"
              value={statusValue}
              onChange={(event) => setStatusValue(event.target.value)}
              required
            >
              {STATUS_ORDER.map((value) => (
                <option key={value} value={value}>{statusMeta(value).label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="status-comment">Note (optional)</label>
            <textarea
              id="status-comment"
              className="input min-h-[96px] resize-y"
              maxLength={2000}
              value={statusComment}
              onChange={(event) => setStatusComment(event.target.value)}
              placeholder="Share what changed or what happens next..."
            />
            <p className="mt-1 text-right text-xs text-slate-400">{statusComment.length}/2000</p>
          </div>
          <p className="text-xs text-slate-400">Resolved and cancelled changes ask for confirmation before saving.</p>
        </form>
      </Modal>

      <ConfirmDialog
        open={confirmStatusOpen}
        onClose={() => setConfirmStatusOpen(false)}
        onConfirm={() => applyStatus(pendingStatus)}
        title={`Mark this request as ${formatStatus(pendingStatus)}?`}
        description="This will be recorded on the timeline and visible to the student."
        confirmLabel={`Yes, set ${formatStatus(pendingStatus)}`}
        tone={pendingStatus === 'CANCELLED' ? 'danger' : 'primary'}
        loading={statusSaving}
      >
        <p className="text-sm text-slate-600">
          Current status is <strong>{statusMeta(request.status).label}</strong>. The student will see this change immediately.
        </p>
      </ConfirmDialog>
    </motion.div>
  );
}
