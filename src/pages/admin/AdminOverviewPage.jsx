import { Link } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import StatusBadge from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { SCHOOL_DEFAULTS, WEEK_OPTIONS, formatShortDate } from '../../data/dllTemplates';

export default function AdminOverviewPage() {
  const { teachers, dlls, activeWeek, setActiveWeek, reminders, sendReminder } = useApp();

  const weekMeta = WEEK_OPTIONS.find((w) => w.week === activeWeek);

  const trackerRows = teachers.map((teacher) => {
    const match = dlls.find(
      (d) =>
        d.teacherEmail.toLowerCase() === teacher.email.toLowerCase() &&
        d.week === activeWeek &&
        d.status !== 'Draft'
    );
    return {
      teacher,
      dll: match || null,
      status: match ? match.status : 'Not Submitted',
    };
  });

  const submittedCount = trackerRows.filter((r) => r.dll !== null).length;
  const approvedCount = trackerRows.filter((r) => r.status === 'Approved').length;
  const pendingCount = trackerRows.filter((r) => r.status === 'Pending Review').length;
  const missingRows = trackerRows.filter((r) => r.status === 'Not Submitted');

  const pendingQueue = dlls
    .filter((d) => d.status === 'Pending Review')
    .sort((a, b) => new Date(b.submittedAt) - new Date(a.submittedAt));

  return (
    <PortalLayout
      title="Admin Dashboard"
      subtitle={`${SCHOOL_DEFAULTS.currentQuarter} • DepEd DLL Monitoring & Verification`}
      actions={
        <div className="week-picker">
          <label htmlFor="admin-week-select">Monitoring:</label>
          <select
            id="admin-week-select"
            className="form-input"
            value={activeWeek}
            onChange={(e) => setActiveWeek(Number(e.target.value))}
          >
            {WEEK_OPTIONS.map((w) => (
              <option key={w.week} value={w.week}>
                {w.label} ({w.dates})
              </option>
            ))}
          </select>
        </div>
      }
    >
      {/* KPI Grid */}
      <section className="kpi-grid" aria-label="Monitoring metrics">
        <div className="kpi-card">
          <span className="kpi-label">Total Faculty</span>
          <strong className="kpi-value">{teachers.length}</strong>
          <span className="kpi-sub">Active teachers</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Submitted (Week {activeWeek})</span>
          <strong className="kpi-value">
            {submittedCount}/{teachers.length}
          </strong>
          <span className="kpi-sub">{weekMeta?.dates}</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Pending Review</span>
          <strong className="kpi-value tone-warning">{pendingCount}</strong>
          <span className="kpi-sub">{pendingQueue.length} total in queue</span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Not Submitted</span>
          <strong className="kpi-value tone-danger">{missingRows.length}</strong>
          <span className="kpi-sub">{approvedCount} approved this week</span>
        </div>
      </section>

      <div className="two-col-grid">
        {/* Missing Submissions List */}
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Not Submitted &mdash; Week {activeWeek}</h3>
              <p>Teachers who have not yet sent their Weekly DLL.</p>
            </div>
            <Link to="/admin/tracker" className="text-link">
              Full tracker &rarr;
            </Link>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Teacher</th>
                  <th>Subject</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {missingRows.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="empty-cell">
                      All teachers have submitted their DLL for Week {activeWeek}.
                    </td>
                  </tr>
                ) : (
                  missingRows.map(({ teacher }) => {
                    const key = `${teacher.email.toLowerCase()}__w${activeWeek}`;
                    const remindedAt = reminders[key];
                    return (
                      <tr key={teacher.id}>
                        <td>
                          <div className="font-medium">{teacher.name}</div>
                          <small className="muted-text">{teacher.email}</small>
                        </td>
                        <td>
                          <div>{teacher.department}</div>
                          <small className="muted-text">{teacher.gradeLevel}</small>
                        </td>
                        <td className="text-right">
                          <button
                            type="button"
                            className={`btn btn-sm ${remindedAt ? 'btn-secondary' : 'btn-primary'}`}
                            onClick={() => sendReminder(teacher.email.toLowerCase(), activeWeek)}
                          >
                            {remindedAt ? 'Reminded' : 'Send Reminder'}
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

        {/* Pending Review Queue */}
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Pending Review Queue</h3>
              <p>Weekly DLLs waiting for your approval or feedback.</p>
            </div>
            <Link to="/admin/reviews" className="text-link">
              Review all &rarr;
            </Link>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Teacher</th>
                  <th>Week &amp; Subject</th>
                  <th>Submitted</th>
                  <th className="text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingQueue.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="empty-cell">
                      No DLLs pending review. You&apos;re all caught up.
                    </td>
                  </tr>
                ) : (
                  pendingQueue.slice(0, 5).map((dll) => (
                    <tr key={dll.id}>
                      <td>
                        <div className="font-medium">{dll.teacherName}</div>
                        <small className="muted-text">{dll.gradeLevel}</small>
                      </td>
                      <td>
                        <div>Week {dll.week} &bull; {dll.learningArea}</div>
                        <small className="muted-text">{dll.teachingDates}</small>
                      </td>
                      <td>{formatShortDate(dll.submittedAt)}</td>
                      <td className="text-right">
                        <Link
                          to={`/admin/reviews?id=${dll.id}`}
                          className="btn btn-primary btn-sm"
                        >
                          Review
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Quick Snapshot of All Teachers for Current Week */}
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Week {activeWeek} Faculty Compliance List</h3>
            <p>Quick formal checklist of every teacher&apos;s DLL status.</p>
          </div>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Teacher</th>
                <th>Email</th>
                <th>Department / Grade</th>
                <th>Status</th>
                <th>Submitted Date</th>
              </tr>
            </thead>
            <tbody>
              {trackerRows.map(({ teacher, dll, status }) => (
                <tr key={teacher.id}>
                  <td className="font-medium">{teacher.name}</td>
                  <td className="muted-text">{teacher.email}</td>
                  <td>{teacher.department} &bull; {teacher.gradeLevel}</td>
                  <td><StatusBadge status={status} /></td>
                  <td>{dll ? formatShortDate(dll.submittedAt) : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PortalLayout>
  );
}
