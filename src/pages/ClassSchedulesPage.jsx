import DashboardLayout from '../components/DashboardLayout';

export default function ClassSchedulesPage() {
  return (
    <DashboardLayout
      activeKey="schedules"
      pageTitle="Class Schedules"
      subtitle="Weekly Timetable"
    >
      <div className="page-section">
        <header className="page-header">
          <div>
            <h1>Class Schedules</h1>
            <p>View your weekly teaching periods, room assignments, and prep blocks.</p>
          </div>
        </header>

        <div className="card-grid">
          <article className="info-card">
            <span className="badge">Mon / Wed / Fri</span>
            <h2>08:00 AM &ndash; 09:00 AM</h2>
            <p>Grade 7 Mathematics &bull; Room 204</p>
          </article>
          <article className="info-card">
            <span className="badge">Tue / Thu</span>
            <h2>09:30 AM &ndash; 10:45 AM</h2>
            <p>Grade 8 Science &bull; Lab 102</p>
          </article>
          <article className="info-card">
            <span className="badge">Daily</span>
            <h2>01:00 PM &ndash; 02:00 PM</h2>
            <p>Faculty Prep &amp; Lesson Planning</p>
          </article>
        </div>
      </div>
    </DashboardLayout>
  );
}
