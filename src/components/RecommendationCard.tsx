import { CheckCircle2 } from 'lucide-react';

interface Props {
  recommendations: string[];
}

const colors = {
  primary: '#1E40AF',
  primaryLight: '#3B82F6',
  border: '#E2E8F0',
  onSurface: '#0b1c30',
  onSurfaceVariant: '#444653',
  outline: '#757684',
};

export default function RecommendationCard({ recommendations }: Props) {
  if (!recommendations || recommendations.length === 0) {
    return null;
  }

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
        className="px-5 py-3"
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" style={{ color: colors.primary }} />
          <p
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: colors.outline }}
          >
            Rekomendasi Penanganan Awal
          </p>
        </div>
      </div>

      {/* ── Checklist body ── */}
      <div className="p-5">
        <ul className="space-y-2.5">
          {recommendations.map((item, index) => (
            <li
              key={index}
              className="flex items-start gap-3 py-1.5"
            >
              {/* Check indicator */}
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ backgroundColor: '#DCFCE7' }}
              >
                <CheckCircle2
                  className="w-3.5 h-3.5"
                  style={{ color: '#16A34A' }}
                />
              </div>
              {/* Text */}
              <span
                className="text-sm leading-5 font-medium"
                style={{ color: colors.onSurfaceVariant }}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
