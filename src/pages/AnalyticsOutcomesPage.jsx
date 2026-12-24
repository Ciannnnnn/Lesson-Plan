import DashboardLayout from '../components/DashboardLayout';

export default function AnalyticsOutcomesPage() {
  return (
    <DashboardLayout
      activeKey="analytics"
      pageTitle="Analytics & Outcomes"
      subtitle="Learning Progress"
    >
      <div className="page-section">
        <header className="page-header">
          <div>
            <h1>Analytics &amp; Outcomes</h1>
            <p>Track lesson completion, assessment mastery, and curriculum coverage.</p>
          </div>
        </header>

        <div className="card-grid">
          <article className="info-card">
            <span className="badge">Completion Rate</span>
            <h2>86%</h2>
            <p>Lessons delivered on schedule this term</p>
          </article>
          <article className="info-card">
            <span className="badge">Standards Mastery</span>
            <h2>78%</h2>
            <p>Average student proficiency across units</p>
          </article>
          <article className="info-card">
            <span className="badge">Active Plans</span>
            <h2>14</h2>
            <p>Published lesson plans for current quarter</p>
          </article>
        </div>
      </div>
    </DashboardLayout>
  );
}
