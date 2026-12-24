import { useState } from 'react';
import { COMMENT_DAYS, COMMENT_SECTIONS, formatShortDate } from '../data/dllTemplates';
import { CheckIcon, MessageSquareIcon, TrashIcon } from './Icons';

export default function SideCommentsPanel({
  dll,
  canAdd = false,
  canDelete = false,
  onAddComment,
  onToggleResolve,
  onDeleteComment,
}) {
  const [section, setSection] = useState('General');
  const [day, setDay] = useState('All Days');
  const [text, setText] = useState('');

  const comments = dll?.sideComments || [];
  const openCount = comments.filter((c) => !c.resolved).length;

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAddComment?.({ section, day, text: text.trim() });
    setText('');
  }

  return (
    <aside className="side-comments-panel no-print" aria-label="Side comments">
      <div className="side-comments-head">
        <div className="side-comments-title">
          <MessageSquareIcon size={16} />
          <h4>Side Comments</h4>
        </div>
        <span className="comment-counter">
          {openCount} open / {comments.length}
        </span>
      </div>

      <div className="side-comments-list">
        {comments.length === 0 ? (
          <div className="side-comments-empty">
            <p>No side comments yet.</p>
            {canAdd && <small>Select a section and day below to leave targeted feedback.</small>}
          </div>
        ) : (
          comments.map((c) => (
            <div
              key={c.id}
              className={`comment-card ${c.resolved ? 'resolved' : ''}`}
            >
              <div className="comment-meta-tags">
                <span className="comment-tag">{c.section}</span>
                <span className="comment-tag day">{c.day}</span>
                {c.resolved && <span className="comment-resolved-pill">Resolved</span>}
              </div>

              <p className="comment-text">{c.text}</p>

              <div className="comment-footer">
                <div className="comment-author">
                  <strong>{c.author}</strong>
                  <span>{formatShortDate(c.createdAt)}</span>
                </div>

                <div className="comment-actions">
                  {onToggleResolve && (
                    <button
                      type="button"
                      className="icon-action-btn"
                      title={c.resolved ? 'Reopen comment' : 'Mark as resolved'}
                      onClick={() => onToggleResolve(c.id)}
                    >
                      <CheckIcon size={14} />
                      <span>{c.resolved ? 'Reopen' : 'Resolve'}</span>
                    </button>
                  )}
                  {canDelete && onDeleteComment && (
                    <button
                      type="button"
                      className="icon-action-btn danger"
                      title="Delete comment"
                      onClick={() => onDeleteComment(c.id)}
                    >
                      <TrashIcon size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {canAdd && (
        <form className="side-comment-form" onSubmit={handleSubmit}>
          <div className="side-comment-selects">
            <select
              className="form-input"
              aria-label="DLL section"
              value={section}
              onChange={(e) => setSection(e.target.value)}
            >
              {COMMENT_SECTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <select
              className="form-input"
              aria-label="Day of week"
              value={day}
              onChange={(e) => setDay(e.target.value)}
            >
              {COMMENT_DAYS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <textarea
            rows={3}
            className="form-textarea"
            placeholder="Write a specific note for the teacher..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
            Post Side Comment
          </button>
        </form>
      )}
    </aside>
  );
}
