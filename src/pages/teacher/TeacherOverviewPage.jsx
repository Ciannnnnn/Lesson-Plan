import { Link, useNavigate } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import StatusBadge from '../../components/StatusBadge';
import { MessageSquareIcon, PlusIcon } from '../../components/Icons';
import { useApp } from '../../context/AppContext';
import { WEEK_OPTIONS, formatShortDate } from '../../data/dllTemplates';

export default function TeacherOverviewPage() {
  const { currentUser, dlls, reminders, schoolSettings } = useApp();
  const navigate = useNavigate();

  const myDlls = dlls
    .filter((d) => d.teacherEmail.toLowerCase() === currentUser?.email?.toLowerCase())
    .sort((a, b) => b.week - a.week || new Date(b.updatedAt) - new Date(a.updatedAt));

  const counts = {
    total: myDlls.length,
    approved: myDlls.filter((d) => d.status === 'Approved').length,
    pending: myDlls.filter((d) => d.status === 'Pending Review').length,
    revision: myDlls.filter((d) => d.status === 'Needs Revision').length,
    draft: myDlls.filter((d) => d.status === 'Draft').length,
  };

  const currentWeekMeta = WEEK_OPTIONS.find((w) => w.week === schoolSettings.currentWeek);
  const currentWeekDll = myDlls.find((d) => d.week === schoolSettings.currentWeek);
  const reminderKey = `${currentUser?.email?.toLowerCase()}__w${schoolSettings.currentWeek}`;
  const hasReminder = Boolean(reminders[reminderKey]) && (!currentWeekDll || currentWeekDll.status === 'Draft');

  return (
    <PortalLayout
      title="Teacher Dashboard"
      subtitle={`${schoolSettings.currentQuarter} • Week ${schoolSettings.currentWeek} (${currentWeekMeta?.dates})`}
      actions={
        <Link to="/teacher/dll" className="btn btn-primary">
          <PlusIcon size={15} />
          <span>New Weekly DLL</span>
        </Link>
      }
    >
      {hasReminder && (
        <div className="notice notice-warning">
          <div>
            <strong>Admin Reminder:</strong> Your Weekly DLL for Week {schoolSettings.currentWeek} ({currentWeekMeta?.dates}) has not been submitted yet.
          </div>
          <Link to={`/teacher/dll?week=${schoolSettings.currentWeek}`} className="btn btn-secondary btn-sm">
            Prepare DLL
          </Link>
        </div>
      )}

      <section className="panel current-week-panel">
        <div className="current-week-info">
          <div className="eyebrow">Current Submission Window</div>
          <h2>
            Week {schoolSettings.currentWeek} Daily Lesson Log ({currentWeekMeta?.dates})
          </h2>
          <p>
            {currentWeekDll ? (
              <>
                {currentWeekDll.gradeLevel} &bull; {currentWeekDll.learningArea} &bull; Status:{' '}
                <StatusBadge status={currentWeekDll.status} />
              </>
            ) : (
              `Due ${schoolSettings.deadlineNote || 'every Friday'}. You have not submitted your Weekly DLL yet.`
            )}
          </p>
        </div>
        <div className="current-week-actions">
          {currentWeekDll ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate(`/teacher/dll?id=${currentWeekDll.id}`)}
            >
              {currentWeekDll.status === 'Needs Revision'
                ? 'Revise & Resubmit'
                : currentWeekDll.status === 'Draft'
                ? 'Continue Editing'
                : 'Open DLL'}
            </button>
          ) : (
            <Link
              to={`/teacher/dll?week=${schoolSettings.currentWeek}`}
              className="btn btn-primary"
            >
              Create Week {schoolSettings.currentWeek} DLL
            </Link>
          )}
        </div>
      </section>

      <section className="kpi-grid" aria-label="Summary metrics">
        <div className="kpi-card">
          <span className="kpi-label">Total Weekly DLLs</span>
          <strong className="kpi-value">{counts.total}</strong>
          <span className="kpi-sub">This quarter</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Approved</span>
          <strong className="kpi-value tone-success">{counts.approved}</strong>
          <span className="kpi-sub">Checked by admin</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Pending Review</span>
          <strong className="kpi-value tone-warning">{counts.pending}</strong>
          <span className="kpi-sub">Awaiting verification</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Needs Revision</span>
          <strong className="kpi-value tone-danger">{counts.revision}</strong>
          <span className="kpi-sub">{counts.draft} draft(s) saved</span>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Recent Weekly DLL Submissions</h3>
            <p>Track status, side comments, and review remarks from administration.</p>
          </div>
          <Link to="/teacher/submissions" className="text-link">
            View all &rarr;
          </Link>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Week</th>
                <th>Subject &amp; Grade</th>
                <th>Dates</th>
                <th>Comments</th>
                <th>Status</th>
                <th>Submitted</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {myDlls.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    No lesson plans yet. Click &ldquo;New Weekly DLL&rdquo; to get started.
                  </td>
                </tr>
              ) : (
                myDlls.slice(0, 6).map((dll) => {
                  const totalComments = (dll.sideComments || []).length;
                  const openComments = (dll.sideComments || []).filter((c) => !c.resolved).length;
                  return (
                    <tr key={dll.id}>
                      <td className="font-medium">Week {dll.week}</td>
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
                      <td>
                        <StatusBadge status={dll.status} />
                      </td>
                      <td>{formatShortDate(dll.submittedAt)}</td>
                      <td className="text-right">
                        <Link
                          to={`/teacher/dll?id=${dll.id}`}
                          className="btn btn-secondary btn-sm"
                        >
                          {dll.status === 'Draft' || dll.status === 'Needs Revision'
                            ? 'Edit'
                            : 'View'}
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </PortalLayout>
  );
}
