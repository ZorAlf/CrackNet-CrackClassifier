import { CheckCircle2, Cpu } from 'lucide-react';
import { ClassificationResult } from '../services/api';

interface Props {
  result: ClassificationResult;
}

const colors = {
  primary: '#1E40AF',
  primaryLight: '#3B82F6',
  border: '#E2E8F0',
  onSurface: '#0b1c30',
  onSurfaceVariant: '#444653',
  outline: '#757684',
};

function ConfidenceBars({ distribution }: { distribution: ClassificationResult['distribution'] }) {
  return (
    <div className="space-y-3">
      <p
        className="text-[10px] font-semibold uppercase tracking-widest"
        style={{ color: colors.outline }}
      >
        Confidence Distribution
      </p>
      <div className="space-y-2.5">
        {distribution.map((item) => (
          <div key={item.label}>
            <div className="flex items-center justify-between mb-1.5">
              <span
                className="text-xs font-medium"
                style={{
                  color: item.isPredicted ? colors.onSurface : colors.onSurfaceVariant,
                  fontWeight: item.isPredicted ? 600 : 400,
                }}
              >
                {item.label}
              </span>
              <span
                className="text-xs font-bold"
                style={{
                  color: item.isPredicted ? colors.primary : colors.outline,
                }}
              >
                {item.value}%
              </span>
            </div>
            <div
              className="h-1.5 rounded-full overflow-hidden"
              style={{ backgroundColor: '#F1F5F9' }}
            >
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${item.value}%`,
                  backgroundColor: item.isPredicted ? colors.primary : '#CBD5E1',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ResultPanel({ result }: Props) {
  return (
    <div className="space-y-5">
      {/* ── Prediction Result (most prominent) ── */}
      <div className="text-center py-4">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
          style={{
            backgroundColor: '#EFF6FF',
            border: `1px solid ${colors.primaryLight}40`,
          }}
        >
          <CheckCircle2 className="w-4 h-4" style={{ color: colors.primary }} />
          <span
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: colors.primary }}
          >
            Hasil Klasifikasi
          </span>
        </div>

        {/* Prediction title */}
        <h2
          className="text-3xl font-bold mb-2"
          style={{ color: colors.onSurface, lineHeight: 1.2 }}
        >
          {result.predictedClass}
        </h2>

        {/* Confidence */}
        <p
          className="text-sm font-medium"
          style={{ color: colors.onSurfaceVariant }}
        >
          {result.confidence}% confidence
        </p>
      </div>

      {/* Divider */}
      <div style={{ borderTop: `1px solid ${colors.border}` }} />

      {/* ── Confidence Distribution ── */}
      <div className="px-1">
        <ConfidenceBars distribution={result.distribution} />
      </div>

      {/* Divider */}
      <div style={{ borderTop: `1px solid ${colors.border}` }} />

      {/* Model info */}
      <div className="flex items-center justify-center gap-2">
        <Cpu className="w-3.5 h-3.5" style={{ color: colors.outline }} />
        <span className="text-xs" style={{ color: colors.outline }}>
          Model: Swin Transformer
        </span>
      </div>
    </div>
  );
}
