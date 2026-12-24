import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import StatusBadge from '../../components/StatusBadge';
import DllDocumentView from '../../components/DllDocumentView';
import SideCommentsPanel from '../../components/SideCommentsPanel';
import { CloseIcon, MessageSquareIcon, PrinterIcon } from '../../components/Icons';
import { useApp } from '../../context/AppContext';
import { formatShortDate } from '../../data/dllTemplates';

const FILTERS = ['All', 'Pending Review', 'Needs Revision', 'Approved'];

export default function AdminReviewsPage() {
  const {
    dlls,
    reviewDll,
    addSideComment,
    toggleResolveComment,
    deleteSideComment,
  } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedId, setSelectedId] = useState(searchParams.get('id') || null);
  const [remarks, setRemarks] = useState('');
  const [toast, setToast] = useState(null);

  const submittedDlls = dlls
    .filter((d) => d.status !== 'Draft')
    .sort((a, b) => {
      if (a.status === 'Pending Review' && b.status !== 'Pending Review') return -1;
      if (a.status !== 'Pending Review' && b.status === 'Pending Review') return 1;
      return new Date(b.submittedAt) - new Date(a.submittedAt);
    });

  const filtered = statusFilter === 'All'
    ? submittedDlls
    : submittedDlls.filter((d) => d.status === statusFilter);

  const selectedDll = submittedDlls.find((d) => d.id === selectedId) || null;

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setSelectedId(paramId);
    }
  }, [searchParams]);

  useEffect(() => {
    if (selectedDll) {
      setRemarks(selectedDll.adminRemarks || '');
    }
  }, [selectedDll?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  function openReview(dll) {
    setSelectedId(dll.id);
    setSearchParams({ id: dll.id });
    setToast(null);
  }

  function closeReview() {
    setSelectedId(null);
    setSearchParams({});
  }

  function handleDecision(decision) {
    if (!selectedDll) return;
    if (decision === 'Needs Revision' && !remarks.trim() && (selectedDll.sideComments || []).length === 0) {
      setToast({
        tone: 'danger',
        text: 'Add overall remarks or a side comment explaining what the teacher should revise.',
      });
      return;
    }

    reviewDll(selectedDll.id, decision, remarks);
    setToast({
      tone: 'success',
      text: `Week ${selectedDll.week} DLL by ${selectedDll.teacherName} marked as ${decision}.`,
    });
  }

  return (
    <PortalLayout
      title="Review DLLs"
      subtitle="Inspect submitted DepEd Daily Lesson Logs, leave side comments, and approve or return."
    >
      {toast && !selectedDll && (
        <div className={`notice notice-${toast.tone} no-print`}>
          <span>{toast.text}</span>
          <button
            type="button"
            className="notice-close"
            onClick={() => setToast(null)}
            aria-label="Dismiss"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      )}

      <section className="panel no-print">
        <div className="toolbar">
          <div className="filter-pills">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`pill-btn ${statusFilter === f ? 'active' : ''}`}
                onClick={() => setStatusFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="muted-text">{filtered.length} submission(s)</span>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Teacher</th>
                <th>Week</th>
                <th>Subject &amp; Grade</th>
                <th>Dates</th>
                <th>Comments</th>
                <th>Submitted</th>
                <th>Status</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="empty-cell">
                    No submitted DLLs match this filter.
                  </td>
                </tr>
              ) : (
                filtered.map((dll) => {
                  const totalComments = (dll.sideComments || []).length;
                  const openComments = (dll.sideComments || []).filter((c) => !c.resolved).length;
                  return (
                    <tr key={dll.id}>
                      <td>
                        <div className="font-medium">{dll.teacherName}</div>
                        <small className="muted-text">{dll.teacherEmail}</small>
                      </td>
                      <td>Week {dll.week}</td>
                      <td>
                        <div>{dll.learningArea}</div>
                        <small className="muted-text">{dll.gradeLevel}</small>
                      </td>
                      <td>{dll.teachingDates}</td>
                      <td>
                        {totalComments > 0 ? (
                          <span className={`comment-badge ${openComments > 0 ? 'has-open' : ''}`}>
                            <MessageSquareIcon size={13} />
                            {openComments > 0 ? `${openComments} open` : `${totalComments}`}
                          </span>
                        ) : (
                          <span className="muted-text">—</span>
                        )}
                      </td>
                      <td>{formatShortDate(dll.submittedAt)}</td>
                      <td><StatusBadge status={dll.status} /></td>
                      <td className="text-right">
                        <button
                          type="button"
                          className={`btn btn-sm ${
                            dll.status === 'Pending Review' ? 'btn-primary' : 'btn-secondary'
                          }`}
                          onClick={() => openReview(dll)}
                        >
                          {dll.status === 'Pending Review' ? 'Review' : 'View'}
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedDll && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Review Weekly DLL">
          <div className="modal-sheet modal-review-split">
            <div className="modal-header no-print">
              <div>
                <h3>
                  {selectedDll.teacherName} &mdash; Week {selectedDll.week} {selectedDll.learningArea}
                </h3>
                <p>
                  {selectedDll.gradeLevel} &bull; {selectedDll.teachingDates} &bull;{' '}
                  <StatusBadge status={selectedDll.status} />
                </p>
              </div>
              <div className="btn-row">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
                  <PrinterIcon size={14} />
                  <span>Print</span>
                </button>
                <button type="button" className="btn btn-secondary btn-sm" onClick={closeReview}>
                  <CloseIcon size={14} />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="modal-split-body">
              <div className="modal-doc-pane">
                {toast && (
                  <div className={`notice notice-${toast.tone} no-print`} style={{ marginBottom: 14 }}>
                    <span>{toast.text}</span>
                  </div>
                )}

                <DllDocumentView dll={selectedDll} />

                <div className="review-action-box no-print">
                  <label htmlFor="admin-remarks-input">
                    <strong>Overall Review Decision &amp; Summary Remarks</strong>
                  </label>
                  <textarea
                    id="admin-remarks-input"
                    rows={3}
                    className="form-textarea"
                    placeholder="Write an overall approval note or summary of revisions required..."
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                  />
                  <div className="btn-row justify-end">
                    <button
                      type="button"
                      className="btn btn-danger-outline"
                      onClick={() => handleDecision('Needs Revision')}
                    >
                      Return for Revision
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => handleDecision('Approved')}
                    >
                      Approve DLL
                    </button>
                  </div>
                </div>
              </div>

              <SideCommentsPanel
                dll={selectedDll}
                canAdd
                canDelete
                onAddComment={(payload) => addSideComment(selectedDll.id, payload)}
                onToggleResolve={(commentId) => toggleResolveComment(selectedDll.id, commentId)}
                onDeleteComment={(commentId) => deleteSideComment(selectedDll.id, commentId)}
              />
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
