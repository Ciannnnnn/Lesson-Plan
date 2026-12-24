import DashboardLayout from '../components/DashboardLayout';

export default function CurriculumMapPage() {
  return (
    <DashboardLayout
      activeKey="map"
      pageTitle="Curriculum Map"
      subtitle="Term Overview"
    >
      <div className="page-section">
        <header className="page-header">
          <div>
            <h1>Curriculum Map</h1>
            <p>Align units, pacing guides, and learning standards across the academic term.</p>
          </div>
        </header>

        <div className="card-grid">
          <article className="info-card">
            <span className="badge">Quarter 1</span>
            <h2>Foundations &amp; Number Sense</h2>
            <p>Weeks 1 &ndash; 6 &bull; 12 Standards Covered</p>
          </article>
          <article className="info-card">
            <span className="badge">Quarter 2</span>
            <h2>Algebraic Thinking &amp; Functions</h2>
            <p>Weeks 7 &ndash; 12 &bull; 9 Standards Covered</p>
          </article>
          <article className="info-card">
            <span className="badge">Quarter 3</span>
            <h2>Geometry &amp; Spatial Reasoning</h2>
            <p>Weeks 13 &ndash; 18 &bull; 10 Standards Covered</p>
          </article>
        </div>
      </div>
    </DashboardLayout>
  );
}
