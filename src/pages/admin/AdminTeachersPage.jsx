import { useState } from 'react';
import PortalLayout from '../../components/PortalLayout';
import {
  CloseIcon,
  EditIcon,
  KeyIcon,
  PlusIcon,
  SettingsIcon,
  TrashIcon,
  UsersIcon,
} from '../../components/Icons';
import { useApp } from '../../context/AppContext';
import {
  GRADE_LEVELS,
  QUARTER_OPTIONS,
  SUBJECT_OPTIONS,
  WEEK_OPTIONS,
} from '../../data/dllTemplates';

const EMPTY_FORM = {
  name: '',
  email: '',
  password: '',
  role: 'teacher',
  department: 'Mathematics',
  gradeLevel: 'Grade 7',
  section: '',
};

export default function AdminTeachersPage() {
  const {
    currentUser,
    accounts,
    dlls,
    schoolSettings,
    createAccount,
    updateAccount,
    resetAccountPassword,
    toggleAccountActive,
    deleteAccount,
    updateSchoolSettings,
  } = useApp();

  const [activeTab, setActiveTab] = useState('accounts'); // accounts | settings
  const [roleFilter, setRoleFilter] = useState('all'); // all | teacher | admin
  const [search, setSearch] = useState('');
  const [notice, setNotice] = useState(null);

  // Create / Edit modal state
  const [modalMode, setModalMode] = useState(null); // null | 'create' | 'edit'
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  // Reset Password modal state
  const [resetTarget, setResetTarget] = useState(null);
  const [newPassword, setNewPassword] = useState('');

  // School settings form
  const [settingsForm, setSettingsForm] = useState(schoolSettings);

  const totalWeeks = 3;

  const filteredAccounts = accounts.filter((acc) => {
    const matchesRole = roleFilter === 'all' || acc.role === roleFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      acc.name.toLowerCase().includes(q) ||
      acc.email.toLowerCase().includes(q) ||
      (acc.department || '').toLowerCase().includes(q);
    return matchesRole && matchesSearch;
  });

  function openCreate() {
    setForm(EMPTY_FORM);
    setFormError('');
    setEditingId(null);
    setModalMode('create');
  }

  function openEdit(acc) {
    setForm({
      name: acc.name,
      email: acc.email,
      password: '',
      role: acc.role,
      department: acc.department || 'Mathematics',
      gradeLevel: acc.gradeLevel === 'All Grades' ? 'Grade 7' : acc.gradeLevel || 'Grade 7',
      section: acc.section || '',
    });
    setFormError('');
    setEditingId(acc.id);
    setModalMode('edit');
  }

  function handleSaveAccount(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setFormError('Full name and email/username are required.');
      return;
    }

    const normalizedEmail = form.email.trim().toLowerCase();
    const duplicate = accounts.some(
      (a) => a.email.toLowerCase() === normalizedEmail && a.id !== editingId
    );
    if (duplicate) {
      setFormError('An account with that email or username already exists.');
      return;
    }

    if (modalMode === 'create') {
      if (!form.password || form.password.length < 4) {
        setFormError('Please set a password of at least 4 characters.');
        return;
      }
      createAccount(form);
      setNotice({
        tone: 'success',
        text: `Account created for ${form.name} (${form.role === 'admin' ? 'Administrator' : 'Teacher'}).`,
      });
    } else if (modalMode === 'edit' && editingId) {
      const updates = {
        name: form.name,
        email: form.email,
        role: form.role,
        department: form.department,
        gradeLevel: form.gradeLevel,
        section: form.section,
      };
      if (form.password.trim()) {
        updates.password = form.password.trim();
      }
      updateAccount(editingId, updates);
      setNotice({
        tone: 'success',
        text: `Updated account details for ${form.name}.`,
      });
    }

    setModalMode(null);
    setEditingId(null);
    setFormError('');
  }

  function handleResetPassword(e) {
    e.preventDefault();
    if (!resetTarget || newPassword.length < 4) return;
    resetAccountPassword(resetTarget.id, newPassword);
    setNotice({
      tone: 'success',
      text: `Password updated for ${resetTarget.name}.`,
    });
    setResetTarget(null);
    setNewPassword('');
  }

  function handleSaveSettings(e) {
    e.preventDefault();
    updateSchoolSettings(settingsForm);
    setNotice({
      tone: 'success',
      text: 'School and submission cycle settings saved.',
    });
  }

  return (
    <PortalLayout
      title="Accounts & Faculty"
      subtitle="Create, edit, manage user accounts, reset passwords, and configure school settings."
      actions={
        <button type="button" className="btn btn-primary" onClick={openCreate}>
          <PlusIcon size={15} />
          <span>Create Account</span>
        </button>
      }
    >
      {notice && (
        <div className={`notice notice-${notice.tone}`}>
          <span>{notice.text}</span>
          <button
            type="button"
            className="notice-close"
            onClick={() => setNotice(null)}
            aria-label="Dismiss"
          >
            <CloseIcon size={15} />
          </button>
        </div>
      )}

      {/* Sub-navigation Tabs */}
      <div className="section-tabs">
        <button
          type="button"
          className={`section-tab ${activeTab === 'accounts' ? 'active' : ''}`}
          onClick={() => setActiveTab('accounts')}
        >
          <UsersIcon size={15} />
          <span>User Accounts ({accounts.length})</span>
        </button>
        <button
          type="button"
          className={`section-tab ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          <SettingsIcon size={15} />
          <span>School &amp; Cycle Settings</span>
        </button>
      </div>

      {activeTab === 'accounts' ? (
        <section className="panel">
          <div className="toolbar wrap">
            <div className="filter-pills">
              {[
                { key: 'all', label: 'All Accounts' },
                { key: 'teacher', label: 'Teachers' },
                { key: 'admin', label: 'Administrators' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  className={`pill-btn ${roleFilter === item.key ? 'active' : ''}`}
                  onClick={() => setRoleFilter(item.key)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <input
              type="search"
              className="form-input search-compact"
              placeholder="Search name, email, or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name &amp; Login</th>
                  <th>Role</th>
                  <th>Assignment</th>
                  <th>Account Status</th>
                  <th>DLL Compliance</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAccounts.map((acc) => {
                  const isSelf = acc.id === currentUser?.id;
                  const count =
                    acc.role === 'teacher'
                      ? dlls.filter(
                          (d) =>
                            d.teacherEmail.toLowerCase() === acc.email.toLowerCase() &&
                            d.week <= totalWeeks &&
                            d.status !== 'Draft'
                        ).length
                      : 0;
                  const pct = Math.min(100, Math.round((count / totalWeeks) * 100));

                  return (
                    <tr key={acc.id} className={acc.active === false ? 'row-inactive' : ''}>
                      <td>
                        <div className="font-medium">
                          {acc.name} {isSelf && <span className="self-tag">You</span>}
                        </div>
                        <small className="muted-text">{acc.email}</small>
                      </td>
                      <td>
                        <span className={`role-pill ${acc.role}`}>
                          {acc.role === 'admin' ? 'Admin' : 'Teacher'}
                        </span>
                      </td>
                      <td>
                        <div>{acc.department}</div>
                        <small className="muted-text">
                          {acc.gradeLevel}
                          {acc.section ? ` • ${acc.section}` : ''}
                        </small>
                      </td>
                      <td>
                        <span
                          className={`status-badge ${
                            acc.active === false ? 'status-danger' : 'status-success'
                          }`}
                        >
                          {acc.active === false ? 'Deactivated' : 'Active'}
                        </span>
                      </td>
                      <td>
                        {acc.role === 'teacher' ? (
                          <div className="compliance-cell">
                            <div className="progress-track">
                              <div
                                className={`progress-fill ${
                                  pct === 100 ? 'full' : pct >= 50 ? 'mid' : 'low'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                            <span>
                              {count}/{totalWeeks}
                            </span>
                          </div>
                        ) : (
                          <span className="muted-text">—</span>
                        )}
                      </td>
                      <td className="text-right">
                        <div className="btn-row justify-end">
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            title="Edit account"
                            onClick={() => openEdit(acc)}
                          >
                            <EditIcon size={13} />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            title="Reset password"
                            onClick={() => {
                              setResetTarget(acc);
                              setNewPassword('');
                            }}
                          >
                            <KeyIcon size={13} />
                          </button>
                          {!isSelf && (
                            <>
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => {
                                  toggleAccountActive(acc.id);
                                  setNotice({
                                    tone: 'neutral',
                                    text: `${acc.name} has been ${
                                      acc.active === false ? 'reactivated' : 'deactivated'
                                    }.`,
                                  });
                                }}
                              >
                                {acc.active === false ? 'Activate' : 'Deactivate'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger-outline btn-sm"
                                title="Delete account"
                                onClick={() => {
                                  deleteAccount(acc.id);
                                  setNotice({
                                    tone: 'neutral',
                                    text: `Removed account: ${acc.name}.`,
                                  });
                                }}
                              >
                                <TrashIcon size={13} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="panel">
          <div className="section-heading">
            <h3>School &amp; Submission Cycle Settings</h3>
            <p>Displayed on the portal header, sidebar, and official DepEd DLL documents.</p>
          </div>

          <form onSubmit={handleSaveSettings} className="form-grid-2">
            <div className="form-field">
              <label>School Name</label>
              <input
                type="text"
                className="form-input"
                value={settingsForm.schoolName}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, schoolName: e.target.value })
                }
              />
            </div>
            <div className="form-field">
              <label>Schools Division</label>
              <input
                type="text"
                className="form-input"
                value={settingsForm.division}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, division: e.target.value })
                }
              />
            </div>
            <div className="form-field">
              <label>School Year</label>
              <input
                type="text"
                className="form-input"
                value={settingsForm.schoolYear}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, schoolYear: e.target.value })
                }
              />
            </div>
            <div className="form-field">
              <label>Current Quarter</label>
              <select
                className="form-input"
                value={settingsForm.currentQuarter}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, currentQuarter: e.target.value })
                }
              >
                {QUARTER_OPTIONS.map((q) => (
                  <option key={q} value={q}>{q}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Active Monitoring Week</label>
              <select
                className="form-input"
                value={settingsForm.currentWeek}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, currentWeek: Number(e.target.value) })
                }
              >
                {WEEK_OPTIONS.map((w) => (
                  <option key={w.week} value={w.week}>
                    {w.label} ({w.dates})
                  </option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Weekly Submission Deadline</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g., Every Friday, 5:00 PM"
                value={settingsForm.deadlineNote || ''}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, deadlineNote: e.target.value })
                }
              />
            </div>
            <div className="form-field" style={{ gridColumn: '1 / -1' }}>
              <button type="submit" className="btn btn-primary">
                Save Settings
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Create / Edit Account Modal */}
      {modalMode && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-sheet modal-narrow">
            <div className="modal-header">
              <div>
                <h3>{modalMode === 'create' ? 'Create New Account' : 'Edit Account'}</h3>
                <p>
                  {modalMode === 'create'
                    ? 'Set login credentials and role for a teacher or administrator.'
                    : 'Update profile, role, teaching assignment, or password.'}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setModalMode(null)}
              >
                <CloseIcon size={15} />
              </button>
            </div>

            <form className="modal-body" onSubmit={handleSaveAccount}>
              <div className="form-grid-2">
                <div className="form-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    placeholder="e.g., Elena Navarro"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label>Email or Username</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    placeholder="e.g., e.navarro@znhs.edu.ph"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="form-field">
                  <label>Role</label>
                  <select
                    className="form-input"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  >
                    <option value="teacher">Teacher</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <div className="form-field">
                  <label>
                    {modalMode === 'create' ? 'Initial Password' : 'New Password (optional)'}
                  </label>
                  <input
                    type="password"
                    className="form-input"
                    required={modalMode === 'create'}
                    placeholder={
                      modalMode === 'create' ? 'Min. 4 characters' : 'Leave blank to keep current'
                    }
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>

                {form.role === 'teacher' && (
                  <>
                    <div className="form-field">
                      <label>Subject / Department</label>
                      <select
                        className="form-input"
                        value={form.department}
                        onChange={(e) => setForm({ ...form, department: e.target.value })}
                      >
                        {SUBJECT_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-field">
                      <label>Grade Level</label>
                      <select
                        className="form-input"
                        value={form.gradeLevel}
                        onChange={(e) => setForm({ ...form, gradeLevel: e.target.value })}
                      >
                        {GRADE_LEVELS.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-field" style={{ gridColumn: '1 / -1' }}>
                      <label>Advisory / Section</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g., Sampaguita / Narra"
                        value={form.section}
                        onChange={(e) => setForm({ ...form, section: e.target.value })}
                      />
                    </div>
                  </>
                )}
              </div>

              {formError && <p className="field-error">{formError}</p>}

              <div className="btn-row justify-end">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalMode(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {modalMode === 'create' ? 'Create Account' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reset Password Modal */}
      {resetTarget && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-sheet modal-xs">
            <div className="modal-header">
              <div>
                <h3>Reset Password</h3>
                <p>{resetTarget.name} ({resetTarget.email})</p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setResetTarget(null)}
              >
                <CloseIcon size={15} />
              </button>
            </div>
            <form className="modal-body" onSubmit={handleResetPassword}>
              <div className="form-field">
                <label>New Password</label>
                <input
                  type="password"
                  className="form-input"
                  required
                  minLength={4}
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div className="btn-row justify-end">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setResetTarget(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PortalLayout>
  );
}
