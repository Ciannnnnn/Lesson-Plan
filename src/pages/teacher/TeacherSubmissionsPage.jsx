import { useState } from 'react';
import { Link } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import StatusBadge from '../../components/StatusBadge';
import DllDocumentView from '../../components/DllDocumentView';
import SideCommentsPanel from '../../components/SideCommentsPanel';
import {
  CloseIcon,
  MessageSquareIcon,
  PlusIcon,
  PrinterIcon,
} from '../../components/Icons';
import { useApp } from '../../context/AppContext';
import { formatShortDate } from '../../data/dllTemplates';

const FILTERS = ['All', 'Draft', 'Pending Review', 'Needs Revision', 'Approved'];

export default function TeacherSubmissionsPage() {
  const { currentUser, dlls, deleteDll, toggleResolveComment } = useApp();
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewingId, setViewingId] = useState(null);

  const myDlls = dlls
    .filter((d) => d.teacherEmail.toLowerCase() === currentUser?.email?.toLowerCase())
    .sort((a, b) => b.week - a.week || new Date(b.updatedAt) - new Date(a.updatedAt));

  const filtered = statusFilter === 'All'
    ? myDlls
    : myDlls.filter((d) => d.status === statusFilter);

  const viewingDll = myDlls.find((d) => d.id === viewingId) || null;

  return (
    <PortalLayout
      title="My Submissions"
      subtitle="All weekly DepEd Daily Lesson Logs prepared and submitted."
      actions={
        <Link to="/teacher/dll" className="btn btn-primary no-print">
          <PlusIcon size={15} />
          <span>New Weekly DLL</span>
        </Link>
      }
    >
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
          <span className="muted-text">{filtered.length} record(s)</span>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Week</th>
                <th>Quarter</th>
                <th>Subject &amp; Grade</th>
                <th>Teaching Dates</th>
                <th>Comments</th>
                <th>Status</th>
                <th>Submitted</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="empty-cell">
                    No DLLs match this filter.
                  </td>
                </tr>
              ) : (
                filtered.map((dll) => {
                  const totalComments = (dll.sideComments || []).length;
                  const openComments = (dll.sideComments || []).filter((c) => !c.resolved).length;
                  return (
                    <tr key={dll.id}>
                      <td className="font-medium">Week {dll.week}</td>
                      <td>{dll.quarter}</td>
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
                      <td><StatusBadge status={dll.status} /></td>
                      <td>{formatShortDate(dll.submittedAt)}</td>
                      <td className="text-right">
                        <div className="btn-row justify-end">
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => setViewingId(dll.id)}
                          >
                            Preview
                          </button>
                          <Link
                            to={`/teacher/dll?id=${dll.id}`}
                            className="btn btn-secondary btn-sm"
                          >
                            {dll.status === 'Draft' || dll.status === 'Needs Revision'
                              ? 'Edit'
                              : 'Open'}
                          </Link>
                          {dll.status === 'Draft' && (
                            <button
                              type="button"
                              className="btn btn-danger-outline btn-sm"
                              onClick={() => deleteDll(dll.id)}
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {viewingDll && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="DLL Preview">
          <div className="modal-sheet modal-review-split">
            <div className="modal-header no-print">
              <div>
                <h3>Week {viewingDll.week} DLL &mdash; {viewingDll.learningArea}</h3>
                <p>Status: <StatusBadge status={viewingDll.status} /></p>
              </div>
              <div className="btn-row">
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
                  <PrinterIcon size={14} />
                  <span>Print</span>
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setViewingId(null)}>
                  <CloseIcon size={14} />
                  <span>Close</span>
                </button>
              </div>
            </div>
            <div className="modal-split-body">
              <div className="modal-doc-pane">
                <DllDocumentView dll={viewingDll} />
              </div>
              <SideCommentsPanel
                dll={viewingDll}
                canAdd={false}
                canDelete={false}
                onToggleResolve={(commentId) => toggleResolveComment(viewingDll.id, commentId)}
              />
            </div>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
