import { STATUS_META } from '../data/dllTemplates';

export default function StatusBadge({ status }) {
  const meta = STATUS_META[status] || { label: status, tone: 'neutral' };
  return (
    <span className={`status-badge status-${meta.tone}`}>
      {meta.label}
    </span>
  );
}
