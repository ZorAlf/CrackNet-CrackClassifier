import { Shield, AlertTriangle } from 'lucide-react';
import { CrackInformation } from '../data/crackKnowledge';

interface Props {
  information: CrackInformation;
}

const colors = {
  primary: '#1E40AF',
  border: '#E2E8F0',
  onSurface: '#0b1c30',
  onSurfaceVariant: '#444653',
  outline: '#757684',
};

export default function CrackInformationCard({ information }: Props) {
  const isStructural = information.structuralStatus === 'Struktural';

  const statusColors = isStructural
    ? { bg: '#FEF2F2', border: '#FECACA', dot: '#EF4444', text: '#DC2626', label: 'Struktural' }
    : { bg: '#F0FDF4', border: '#BBF7D0', dot: '#22C55E', text: '#16A34A', label: 'Non-Struktural' };

  return (
    <div
      className="rounded-xl overflow-hidden"
      style={{
        backgroundColor: '#FFFFFF',
        border: `1px solid ${colors.border}`,
        boxShadow:
          '0 1px 3px 0 rgba(30, 64, 175, 0.04), 0 1px 2px -1px rgba(30, 64, 175, 0.04)',
      }}
    >
      {/* ── Header ── */}
      <div
        className="px-5 py-3.5"
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4" style={{ color: colors.primary }} />
          <p
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: colors.outline }}
          >
            Informasi Retakan
          </p>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="p-5 space-y-4">

        {/* Crack name — prominent */}
        <div>
          <h3
            className="text-xl font-bold leading-tight"
            style={{ color: colors.onSurface }}
          >
            {information.title}
          </h3>
        </div>

        {/* ── Status Badge ── */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{
            backgroundColor: statusColors.bg,
            border: `1px solid ${statusColors.border}`,
          }}
        >
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ backgroundColor: statusColors.dot }}
          />
          <span
            className="text-xs font-bold"
            style={{ color: statusColors.text }}
          >
            {statusColors.label}
          </span>
        </div>

        {/* ── Description ── */}
        <div>
          <p
            className="text-sm leading-7"
            style={{ color: colors.onSurfaceVariant }}
          >
            {information.description}
          </p>
        </div>

        {/* Divider */}
        <div style={{ borderTop: `1px solid ${colors.border}` }} />

        {/* ── Risk Panel ── */}
        <div
          className="flex items-start gap-3 px-4 py-3 rounded-xl"
          style={{
            backgroundColor: '#FFFBEB',
            border: '1px solid #FDE68A',
          }}
        >
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#D97706' }} />
          <div className="flex-1 min-w-0">
            <p
              className="text-[10px] font-bold uppercase tracking-widest mb-1"
              style={{ color: colors.outline }}
            >
              Risiko
            </p>
            <p
              className="text-xs leading-relaxed font-medium"
              style={{ color: '#92400E' }}
            >
              {information.risk}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
