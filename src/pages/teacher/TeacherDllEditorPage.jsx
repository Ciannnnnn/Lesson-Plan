import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import PortalLayout from '../../components/PortalLayout';
import StatusBadge from '../../components/StatusBadge';
import DllDocumentView from '../../components/DllDocumentView';
import SideCommentsPanel from '../../components/SideCommentsPanel';
import {
  CloseIcon,
  EyeIcon,
  MessageSquareIcon,
  PrinterIcon,
} from '../../components/Icons';
import { useApp } from '../../context/AppContext';
import {
  DAYS,
  GRADE_LEVELS,
  PROCEDURE_SECTIONS,
  QUARTER_OPTIONS,
  REFLECTION_SECTIONS,
  SUBJECT_OPTIONS,
  WEEK_OPTIONS,
  createEmptyDll,
} from '../../data/dllTemplates';

export default function TeacherDllEditorPage() {
  const {
    currentUser,
    dlls,
    schoolSettings,
    saveDll,
    submitDll,
    toggleResolveComment,
  } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const editId = searchParams.get('id');
  const paramWeek = Number(searchParams.get('week')) || schoolSettings.currentWeek;

  const [dll, setDll] = useState(() => {
    if (editId) {
      const existing = dlls.find((d) => d.id === editId);
      if (existing) return structuredClone(existing);
    }
    return createEmptyDll({
      school: schoolSettings.schoolName,
      teacherEmail: currentUser?.email || '',
      teacherName: currentUser?.name || '',
      learningArea: currentUser?.department || 'Mathematics',
      gradeLevel: currentUser?.gradeLevel || 'Grade 7',
      quarter: schoolSettings.currentQuarter,
      week: paramWeek,
    });
  });

  const [activeDay, setActiveDay] = useState('Monday');
  const [previewMode, setPreviewMode] = useState(false);
  const [showComments, setShowComments] = useState(true);
  const [feedback, setFeedback] = useState(null);

  // Sync live comments from context so resolving updates immediately
  const liveDllRecord = editId ? dlls.find((d) => d.id === editId) : null;
  const sideComments = liveDllRecord?.sideComments || dll.sideComments || [];
  const openCommentCount = sideComments.filter((c) => !c.resolved).length;

  useEffect(() => {
    if (editId) {
      const existing = dlls.find((d) => d.id === editId);
      if (existing) {
        setDll(structuredClone(existing));
      }
    }
  }, [editId]); // eslint-disable-line react-hooks/exhaustive-deps

  function updateField(field, value) {
    setDll((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'week') {
        const meta = WEEK_OPTIONS.find((w) => w.week === Number(value));
        if (meta) next.teachingDates = meta.dates;
      }
      return next;
    });
  }

  function updateReference(field, value) {
    setDll((prev) => ({
      ...prev,
      references: { ...prev.references, [field]: value },
    }));
  }

  function updateDayField(day, field, value) {
    setDll((prev) => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: { ...prev.days[day], [field]: value },
      },
    }));
  }

  function updateDayNested(day, group, key, value) {
    setDll((prev) => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: {
          ...prev.days[day],
          [group]: { ...prev.days[day][group], [key]: value },
        },
      },
    }));
  }

  function handleSaveDraft() {
    const saved = saveDll({
      ...dll,
      sideComments,
      status: dll.status === 'Needs Revision' ? 'Needs Revision' : 'Draft',
    });
    setDll(saved);
    setFeedback({ tone: 'neutral', text: 'Draft saved.' });
    if (!editId) {
      navigate(`/teacher/dll?id=${saved.id}`, { replace: true });
    }
  }

  function handleSubmit() {
    const hasAnyContent = DAYS.some((d) => dll.days?.[d]?.content?.trim());
    if (!hasAnyContent) {
      setFeedback({
        tone: 'danger',
        text: 'Please enter at least one lesson topic (II. Content) before submitting.',
      });
      return;
    }

    const submitted = submitDll({ ...dll, sideComments });
    setDll(submitted);
    setFeedback({
      tone: 'success',
      text: `Week ${submitted.week} DLL submitted to Admin for review.`,
    });
    if (!editId) {
      navigate(`/teacher/dll?id=${submitted.id}`, { replace: true });
    }
  }

  function handlePrint() {
    setPreviewMode(true);
    setTimeout(() => {
      window.print();
    }, 100);
  }

  const dayData = dll.days[activeDay];
  const isReadOnly = dll.status === 'Approved';
  const hasCommentsPanel = sideComments.length > 0 && showComments;

  return (
    <PortalLayout
      title="Weekly DLL Editor"
      subtitle={`DepEd Order No. 42, s. 2016 • Week ${dll.week} (${dll.teachingDates})`}
      stickyTopbar
      actions={
        <div className="btn-row no-print">
          {sideComments.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowComments((v) => !v)}
            >
              <MessageSquareIcon size={15} />
              <span>
                {showComments ? 'Hide Comments' : 'Comments'} ({openCommentCount})
              </span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setPreviewMode((p) => !p)}
          >
            <EyeIcon size={15} />
            <span>{previewMode ? 'Back to Editor' : 'Preview Table'}</span>
          </button>
          <button type="button" className="btn btn-secondary" onClick={handlePrint}>
            <PrinterIcon size={15} />
            <span>Print</span>
          </button>
          {!isReadOnly && (
            <>
              <button type="button" className="btn btn-secondary" onClick={handleSaveDraft}>
                Save Draft
              </button>
              <button type="button" className="btn btn-primary" onClick={handleSubmit}>
                {dll.status === 'Needs Revision' ? 'Resubmit to Admin' : 'Submit to Admin'}
              </button>
            </>
          )}
        </div>
      }
    >
      {feedback && (
        <div className={`notice notice-${feedback.tone} no-print`}>
          <span>{feedback.text}</span>
          <button
            type="button"
            className="notice-close"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      )}

      {dll.adminRemarks && (dll.status === 'Needs Revision' || dll.status === 'Approved') && (
        <div
          className={`notice ${
            dll.status === 'Needs Revision' ? 'notice-danger' : 'notice-success'
          } no-print`}
        >
          <div>
            <strong>Admin Review ({dll.status}):</strong> {dll.adminRemarks}
          </div>
        </div>
      )}

      <div className={`editor-with-comments ${hasCommentsPanel ? 'has-sidebar' : ''}`}>
        <div className="editor-main-column">
          {previewMode ? (
            <div className="panel preview-panel">
              <DllDocumentView dll={{ ...dll, sideComments }} />
            </div>
          ) : (
            <div className="editor-stack no-print">
              <section className="panel">
                <div className="section-heading">
                  <h3>DLL Header Information</h3>
                  <p>Official DepEd Daily Lesson Log metadata.</p>
                </div>
                <div className="form-grid-4">
                  <div className="form-field">
                    <label>School</label>
                    <input
                      type="text"
                      className="form-input"
                      value={dll.school}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('school', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Teacher</label>
                    <input
                      type="text"
                      className="form-input"
                      value={dll.teacherName}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('teacherName', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Grade Level</label>
                    <select
                      className="form-input"
                      value={dll.gradeLevel}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('gradeLevel', e.target.value)}
                    >
                      {GRADE_LEVELS.map((g) => (
                        <option key={g} value={g}>{g}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Learning Area</label>
                    <select
                      className="form-input"
                      value={dll.learningArea}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('learningArea', e.target.value)}
                    >
                      {SUBJECT_OPTIONS.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Quarter</label>
                    <select
                      className="form-input"
                      value={dll.quarter}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('quarter', e.target.value)}
                    >
                      {QUARTER_OPTIONS.map((q) => (
                        <option key={q} value={q}>{q}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Week Number</label>
                    <select
                      className="form-input"
                      value={dll.week}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('week', Number(e.target.value))}
                    >
                      {WEEK_OPTIONS.map((w) => (
                        <option key={w.week} value={w.week}>
                          {w.label} ({w.dates})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Teaching Dates</label>
                    <input
                      type="text"
                      className="form-input"
                      value={dll.teachingDates}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('teachingDates', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Teaching Time</label>
                    <input
                      type="text"
                      className="form-input"
                      value={dll.teachingTime}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('teachingTime', e.target.value)}
                    />
                  </div>
                </div>
              </section>

              <section className="panel">
                <div className="section-heading">
                  <h3>I. Objectives &amp; III. Learning Resources (Weekly)</h3>
                  <p>Standards and references shared across Monday to Friday.</p>
                </div>
                <div className="form-grid-2">
                  <div className="form-field">
                    <label>A. Content Standards</label>
                    <textarea
                      rows={3}
                      className="form-textarea"
                      value={dll.contentStandards}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('contentStandards', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>B. Performance Standards</label>
                    <textarea
                      rows={3}
                      className="form-textarea"
                      value={dll.performanceStandards}
                      disabled={isReadOnly}
                      onChange={(e) => updateField('performanceStandards', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label>C. Learning Competency / LC Code (Weekly Default)</label>
                  <input
                    type="text"
                    className="form-input"
                    value={dll.learningCompetenciesWeek}
                    disabled={isReadOnly}
                    onChange={(e) => updateField('learningCompetenciesWeek', e.target.value)}
                  />
                </div>

                <div className="form-grid-2">
                  <div className="form-field">
                    <label>Teacher&apos;s Guide Pages</label>
                    <input
                      type="text"
                      className="form-input"
                      value={dll.references.teachersGuide}
                      disabled={isReadOnly}
                      onChange={(e) => updateReference('teachersGuide', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Learner&apos;s Materials Pages</label>
                    <input
                      type="text"
                      className="form-input"
                      value={dll.references.learnersMaterial}
                      disabled={isReadOnly}
                      onChange={(e) => updateReference('learnersMaterial', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Textbook Pages</label>
                    <input
                      type="text"
                      className="form-input"
                      value={dll.references.textbookPages}
                      disabled={isReadOnly}
                      onChange={(e) => updateReference('textbookPages', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Additional Materials (LR Portal)</label>
                    <input
                      type="text"
                      className="form-input"
                      value={dll.references.additionalMaterials}
                      disabled={isReadOnly}
                      onChange={(e) => updateReference('additionalMaterials', e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label>Other Learning Resources</label>
                  <input
                    type="text"
                    className="form-input"
                    value={dll.references.otherResources}
                    disabled={isReadOnly}
                    onChange={(e) => updateReference('otherResources', e.target.value)}
                  />
                </div>
              </section>

              <section className="panel">
                <div className="section-heading">
                  <h3>Weekly Lesson Entries (Monday – Friday)</h3>
                  <p>Select a day tab below to type II. Content, IV. Procedures, V. Remarks, and VI. Reflection.</p>
                </div>

                <div className="day-tabs" role="tablist" aria-label="Days of the week">
                  {DAYS.map((day) => {
                    const filled = Boolean(dll.days?.[day]?.content?.trim());
                    const dayOpenComments = sideComments.filter(
                      (c) => !c.resolved && (c.day === day || c.day === 'All Days')
                    ).length;
                    return (
                      <button
                        key={day}
                        type="button"
                        role="tab"
                        aria-selected={activeDay === day}
                        className={`day-tab ${activeDay === day ? 'active' : ''}`}
                        onClick={() => setActiveDay(day)}
                      >
                        <span>{day}</span>
                        <span className={`day-dot ${filled ? 'filled' : ''}`} aria-hidden="true" />
                        {dayOpenComments > 0 && (
                          <span className="tab-comment-dot" title={`${dayOpenComments} open comment(s)`}>
                            {dayOpenComments}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="day-editor-body">
                  <div className="form-grid-2">
                    <div className="form-field">
                      <label>II. Content / Lesson Topic ({activeDay})</label>
                      <input
                        type="text"
                        className="form-input"
                        value={dayData.content}
                        disabled={isReadOnly}
                        onChange={(e) => updateDayField(activeDay, 'content', e.target.value)}
                      />
                    </div>
                    <div className="form-field">
                      <label>I.C Daily Learning Competency / LC Code ({activeDay})</label>
                      <input
                        type="text"
                        className="form-input"
                        value={dayData.learningCompetency}
                        disabled={isReadOnly}
                        onChange={(e) => updateDayField(activeDay, 'learningCompetency', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="subsection-title">IV. Procedures ({activeDay})</div>
                  <div className="form-grid-2">
                    {PROCEDURE_SECTIONS.map((proc) => (
                      <div key={proc.key} className="form-field">
                        <label>{proc.label}</label>
                        <textarea
                          rows={2}
                          className="form-textarea"
                          value={dayData.procedures[proc.key]}
                          disabled={isReadOnly}
                          onChange={(e) =>
                            updateDayNested(activeDay, 'procedures', proc.key, e.target.value)
                          }
                        />
                      </div>
                    ))}
                  </div>

                  <div className="subsection-title">V. Remarks ({activeDay})</div>
                  <div className="form-field">
                    <textarea
                      rows={2}
                      className="form-textarea"
                      value={dayData.remarks}
                      disabled={isReadOnly}
                      onChange={(e) => updateDayField(activeDay, 'remarks', e.target.value)}
                    />
                  </div>

                  <div className="subsection-title">VI. Reflection ({activeDay})</div>
                  <div className="form-grid-2">
                    {REFLECTION_SECTIONS.map((ref) => (
                      <div key={ref.key} className="form-field">
                        <label>{ref.label}</label>
                        <input
                          type="text"
                          className="form-input"
                          value={dayData.reflection[ref.key]}
                          disabled={isReadOnly}
                          onChange={(e) =>
                            updateDayNested(activeDay, 'reflection', ref.key, e.target.value)
                          }
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          )}
        </div>

        {hasCommentsPanel && (
          <div className="editor-comments-rail no-print">
            <SideCommentsPanel
              dll={{ ...dll, sideComments }}
              canAdd={false}
              canDelete={false}
              onToggleResolve={(commentId) => {
                if (liveDllRecord) {
                  toggleResolveComment(liveDllRecord.id, commentId);
                }
              }}
            />
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
