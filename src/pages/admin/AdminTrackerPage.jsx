import { useState } from 'react';
import { Link } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import StatusBadge from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { WEEK_OPTIONS, formatShortDate } from '../../data/dllTemplates';

const FILTERS = ['All', 'Not Submitted', 'Pending Review', 'Needs Revision', 'Approved'];

export default function AdminTrackerPage() {
  const { teachers, dlls, activeWeek, setActiveWeek, reminders, sendReminder } = useApp();
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  const rows = teachers.map((teacher) => {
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

  const filtered = rows.filter((row) => {
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      row.teacher.name.toLowerCase().includes(q) ||
      row.teacher.email.toLowerCase().includes(q) ||
      row.teacher.department.toLowerCase().includes(q) ||
      row.teacher.gradeLevel.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const weekMeta = WEEK_OPTIONS.find((w) => w.week === activeWeek);

  return (
    <PortalLayout
      title="Submission Tracker"
      subtitle={`Track submitted and missing DepEd DLLs for Week ${activeWeek} (${weekMeta?.dates}).`}
      actions={
        <div className="week-picker">
          <label htmlFor="tracker-week-select">Week:</label>
          <select
            id="tracker-week-select"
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
      <section className="panel">
        <div className="toolbar wrap">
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

          <input
            type="search"
            className="form-input search-compact"
            placeholder="Search teacher, email, or subject..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Teacher Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Grade &amp; Section</th>
                <th>Status</th>
                <th>Submitted Date</th>
                <th className="text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="empty-cell">
                    No teachers found matching your filter.
                  </td>
                </tr>
              ) : (
                filtered.map(({ teacher, dll, status }) => {
                  const key = `${teacher.email.toLowerCase()}__w${activeWeek}`;
                  const remindedAt = reminders[key];
                  return (
                    <tr key={teacher.id}>
                      <td className="font-medium">{teacher.name}</td>
                      <td className="muted-text">{teacher.email}</td>
                      <td>{teacher.department}</td>
                      <td>
                        <div>{teacher.gradeLevel}</div>
                        <small className="muted-text">{teacher.section}</small>
                      </td>
                      <td>
                        <StatusBadge status={status} />
                      </td>
                      <td>
                        {dll ? (
                          formatShortDate(dll.submittedAt)
                        ) : (
                          <span className="muted-text">
                            {remindedAt
                              ? `Reminded ${formatShortDate(remindedAt)}`
                              : 'Not sent'}
                          </span>
                        )}
                      </td>
                      <td className="text-right">
                        {dll ? (
                          <Link
                            to={`/admin/reviews?id=${dll.id}`}
                            className="btn btn-secondary btn-sm"
                          >
                            {status === 'Pending Review' ? 'Review DLL' : 'View DLL'}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            className={`btn btn-sm ${remindedAt ? 'btn-secondary' : 'btn-primary'}`}
                            onClick={() =>
                              sendReminder(teacher.email.toLowerCase(), activeWeek)
                            }
                          >
                            {remindedAt ? 'Remind Again' : 'Send Reminder'}
                          </button>
                        )}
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
