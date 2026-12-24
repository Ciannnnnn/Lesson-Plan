import DashboardLayout from '../components/DashboardLayout';

export default function MyLessonPlansPage() {
  return (
    <DashboardLayout
      activeKey="plans"
      pageTitle="My Lesson Plans"
      subtitle="Drafts & Published"
    >
      <div className="page-section">
        <header className="page-header">
          <div>
            <h1>My Lesson Plans</h1>
            <p>Create, organize, and manage your daily and weekly lesson plans.</p>
          </div>
          <button type="button" className="primary-action">
            + New Lesson Plan
          </button>
        </header>

        <div className="card-grid">
          <article className="info-card">
            <span className="badge">Grade 7 &bull; Mathematics</span>
            <h2>Linear Equations &amp; Graphing</h2>
            <p>45 min &bull; Updated 2 days ago</p>
          </article>
          <article className="info-card">
            <span className="badge">Grade 8 &bull; Science</span>
            <h2>Cellular Respiration Lab</h2>
            <p>60 min &bull; Updated 5 days ago</p>
          </article>
          <article className="info-card">
            <span className="badge">Grade 7 &bull; English</span>
            <h2>Argumentative Essay Structure</h2>
            <p>50 min &bull; Draft</p>
          </article>
        </div>
      </div>
    </DashboardLayout>
  );
}
