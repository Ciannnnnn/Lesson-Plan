import DashboardLayout from '../components/DashboardLayout';

export default function ResourcesLibraryPage() {
  return (
    <DashboardLayout
      activeKey="resources"
      pageTitle="Resources & Library"
      subtitle="Teaching Materials"
    >
      <div className="page-section">
        <header className="page-header">
          <div>
            <h1>Resources &amp; Library</h1>
            <p>Browse worksheets, slide decks, rubrics, and reference materials.</p>
          </div>
          <button type="button" className="primary-action">
            Upload Resource
          </button>
        </header>

        <div className="card-grid">
          <article className="info-card">
            <span className="badge">Worksheet &bull; PDF</span>
            <h2>Algebra Practice Set B</h2>
            <p>24 problems with answer key</p>
          </article>
          <article className="info-card">
            <span className="badge">Presentation &bull; Slides</span>
            <h2>Introduction to Ecosystems</h2>
            <p>18 slides &bull; Visual diagrams included</p>
          </article>
          <article className="info-card">
            <span className="badge">Rubric &bull; Doc</span>
            <h2>Lab Report Grading Rubric</h2>
            <p>4-tier mastery criteria</p>
          </article>
        </div>
      </div>
    </DashboardLayout>
  );
}
