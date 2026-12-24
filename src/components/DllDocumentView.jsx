import {
  DAYS,
  PROCEDURE_SECTIONS,
  REFLECTION_SECTIONS,
  SCHOOL_DEFAULTS,
  formatShortDate,
} from '../data/dllTemplates';
import schoolLogo from '../../Assets/Pictures/zambalesNSH.jpg';

export default function DllDocumentView({ dll }) {
  if (!dll) return null;

  return (
    <div className="dll-sheet" id="deped-dll-printable">
      <div className="dll-official-header with-logo">
        <img src={schoolLogo} alt="Zambales National High School Seal" className="dll-header-logo" />
        <div>
          <div className="dll-republic">Republic of the Philippines &bull; Department of Education</div>
          <h2 className="dll-official-title">DAILY LESSON LOG (DLL)</h2>
          <div className="dll-annex-sub">
            DepEd Order No. 42, s. 2016 &bull; {SCHOOL_DEFAULTS.division} &bull; SY {SCHOOL_DEFAULTS.schoolYear}
          </div>
        </div>
      </div>

      <table className="dll-meta-table">
        <tbody>
          <tr>
            <th>School</th>
            <td>{dll.school || SCHOOL_DEFAULTS.schoolName}</td>
            <th>Grade Level</th>
            <td>{dll.gradeLevel}</td>
          </tr>
          <tr>
            <th>Teacher</th>
            <td>{dll.teacherName || dll.teacherEmail}</td>
            <th>Learning Area</th>
            <td>{dll.learningArea}</td>
          </tr>
          <tr>
            <th>Teaching Dates &amp; Time</th>
            <td>
              Week {dll.week} ({dll.teachingDates}) &bull; {dll.teachingTime}
            </td>
            <th>Quarter</th>
            <td>{dll.quarter}</td>
          </tr>
        </tbody>
      </table>

      <table className="dll-grid-table">
        <thead>
          <tr>
            <th className="dll-row-label-col">Component</th>
            {DAYS.map((day) => (
              <th key={day}>{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* I. OBJECTIVES */}
          <tr className="dll-section-bar">
            <td colSpan={6}>I. OBJECTIVES</td>
          </tr>
          <tr>
            <td className="dll-row-label">A. Content Standards</td>
            <td colSpan={5} className="dll-span-cell">
              {dll.contentStandards || '—'}
            </td>
          </tr>
          <tr>
            <td className="dll-row-label">B. Performance Standards</td>
            <td colSpan={5} className="dll-span-cell">
              {dll.performanceStandards || '—'}
            </td>
          </tr>
          <tr>
            <td className="dll-row-label">C. Learning Competencies / Objectives (LC Code)</td>
            {DAYS.map((day) => (
              <td key={day}>
                {dll.days?.[day]?.learningCompetency || dll.learningCompetenciesWeek || '—'}
              </td>
            ))}
          </tr>

          {/* II. CONTENT */}
          <tr className="dll-section-bar">
            <td colSpan={6}>II. CONTENT</td>
          </tr>
          <tr>
            <td className="dll-row-label">Topic / Lesson</td>
            {DAYS.map((day) => (
              <td key={day}>
                {dll.days?.[day]?.content || '—'}
              </td>
            ))}
          </tr>

          {/* III. LEARNING RESOURCES */}
          <tr className="dll-section-bar">
            <td colSpan={6}>III. LEARNING RESOURCES</td>
          </tr>
          <tr>
            <td className="dll-row-label">A. References</td>
            <td colSpan={5} className="dll-span-cell">
              <div className="dll-ref-grid">
                <div><strong>1. Teacher&apos;s Guide pages:</strong> {dll.references?.teachersGuide || '—'}</div>
                <div><strong>2. Learner&apos;s Materials pages:</strong> {dll.references?.learnersMaterial || '—'}</div>
                <div><strong>3. Textbook pages:</strong> {dll.references?.textbookPages || '—'}</div>
                <div><strong>4. Additional Materials (LR Portal):</strong> {dll.references?.additionalMaterials || '—'}</div>
              </div>
            </td>
          </tr>
          <tr>
            <td className="dll-row-label">B. Other Learning Resources</td>
            <td colSpan={5} className="dll-span-cell">
              {dll.references?.otherResources || '—'}
            </td>
          </tr>

          {/* IV. PROCEDURES */}
          <tr className="dll-section-bar">
            <td colSpan={6}>IV. PROCEDURES</td>
          </tr>
          {PROCEDURE_SECTIONS.map((proc) => (
            <tr key={proc.key}>
              <td className="dll-row-label">{proc.label}</td>
              {DAYS.map((day) => (
                <td key={day}>{dll.days?.[day]?.procedures?.[proc.key] || '—'}</td>
              ))}
            </tr>
          ))}

          {/* V. REMARKS */}
          <tr className="dll-section-bar">
            <td colSpan={6}>V. REMARKS</td>
          </tr>
          <tr>
            <td className="dll-row-label">Lesson Remarks</td>
            {DAYS.map((day) => (
              <td key={day}>{dll.days?.[day]?.remarks || '—'}</td>
            ))}
          </tr>

          {/* VI. REFLECTION */}
          <tr className="dll-section-bar">
            <td colSpan={6}>VI. REFLECTION</td>
          </tr>
          {REFLECTION_SECTIONS.map((ref) => (
            <tr key={ref.key}>
              <td className="dll-row-label">{ref.label}</td>
              {DAYS.map((day) => (
                <td key={day}>{dll.days?.[day]?.reflection?.[ref.key] || '—'}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="dll-signatures">
        <div className="dll-sig-box">
          <div className="dll-sig-line">{dll.teacherName || dll.teacherEmail}</div>
          <span>Prepared by &bull; Subject Teacher</span>
        </div>
        <div className="dll-sig-box">
          <div className="dll-sig-line">
            {dll.reviewedBy || (dll.status === 'Approved' ? 'School Principal' : 'Pending Verification')}
          </div>
          <span>
            Checked by &bull; Principal / Dept. Head
            {dll.reviewedAt ? ` (${formatShortDate(dll.reviewedAt)})` : ''}
          </span>
        </div>
      </div>
    </div>
  );
}
