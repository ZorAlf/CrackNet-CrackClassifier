import { useState, useEffect } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  ImageIcon,
  FileText,
  Loader2,
  AlertCircle,
  Trash2,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { historyService, ClassificationResult } from '../services/api';

const BACKEND_URL = "http://127.0.0.1:5000";

// ============================================================================
// DESIGN TOKENS - Consistent with LandingPage & ClassificationPage
// ============================================================================
const colors = {
  primary: '#1E40AF',
  secondary: '#3B82F6',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  onSurface: '#0b1c30',
  onSurfaceVariant: '#444653',
  outline: '#757684',
  border: '#E2E8F0',
  accent: '#0EA5E9',
};

// ============================================================================
// TYPES
// ============================================================================
type CrackClass = 'Hairline Crack' | 'Small Crack' | 'Moderate Crack';

interface ConfidenceDistribution {
  label: CrackClass;
  value: number;
  isPredicted: boolean;
}

interface HistoryItem {
  id: string;
  image: string;
  predictedClass: CrackClass;
  confidence: number;
  distribution: ConfidenceDistribution[];
  timestamp: Date;
  model: string;
}

// ============================================================================
// MAPPERS — backend API → HistoryItem
// ============================================================================
// Backend returns abbreviated class names ("Small"), need to map to full labels
const labelMap: Record<string, CrackClass> = {
  'Hairline': 'Hairline Crack',
  'Small':    'Small Crack',
  'Moderate': 'Moderate Crack',
};

function apiToHistoryItem(api: ClassificationResult): HistoryItem {
  const predictedClass = labelMap[api.predicted_class] ?? 'Small Crack';

  // Build distribution from the three separate confidence fields
  const distribution: ConfidenceDistribution[] = [
    {
      label: 'Hairline Crack',
      value: Math.round(api.confidence_hairline * 100),
      isPredicted: predictedClass === 'Hairline Crack',
    },
    {
      label: 'Small Crack',
      value: Math.round(api.confidence_small * 100),
      isPredicted: predictedClass === 'Small Crack',
    },
    {
      label: 'Moderate Crack',
      value: Math.round(api.confidence_moderate * 100),
      isPredicted: predictedClass === 'Moderate Crack',
    },
  ];

  // Use the confidence value that corresponds to the predicted class
  const confidenceMap: Record<string, number> = {
    'Hairline Crack': api.confidence_hairline,
    'Small Crack':    api.confidence_small,
    'Moderate Crack': api.confidence_moderate,
  };
  const confidencePercent = Math.round((confidenceMap[predictedClass] ?? 0) * 100);

  return {
    id: String(api.id),
    image: `${BACKEND_URL}/uploads/${api.image_path.split(/[/\\]/).pop()}`,
    predictedClass,
    confidence: confidencePercent,
    distribution,
    timestamp: new Date(api.created_at),
    model: api.model_name,
  };
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function formatDate(date: Date): string {
  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };
  return date.toLocaleDateString('en-US', options);
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

function getClassColor(crackClass: CrackClass): string {
  switch (crackClass) {
    case 'Hairline Crack':
      return '#10B981'; // Green
    case 'Small Crack':
      return '#F59E0B'; // Amber
    case 'Moderate Crack':
      return '#EF4444'; // Red
    default:
      return colors.primary;
  }
}

function getClassBgColor(crackClass: CrackClass): string {
  switch (crackClass) {
    case 'Hairline Crack':
      return '#D1FAE5';
    case 'Small Crack':
      return '#FEF3C7';
    case 'Moderate Crack':
      return '#FEE2E2';
    default:
      return '#EFF6FF';
  }
}

// ============================================================================
// CONFIDENCE BAR COMPONENT
// ============================================================================
interface ConfidenceBarProps {
  label: string;
  value: number;
  isPredicted: boolean;
}

function ConfidenceBar({ label, value, isPredicted }: ConfidenceBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span
          className="text-sm font-medium"
          style={{
            color: isPredicted ? colors.onSurface : colors.onSurfaceVariant,
          }}
        >
          {label}
        </span>
        <span
          className="text-sm font-semibold"
          style={{
            color: isPredicted ? colors.primary : colors.onSurfaceVariant,
          }}
        >
          {value}%
        </span>
      </div>
      <div
        className="h-2 rounded-full overflow-hidden"
        style={{ backgroundColor: '#F1F5F9' }}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${value}%`,
            backgroundColor: isPredicted ? colors.primary : '#CBD5E1',
          }}
        />
      </div>
    </div>
  );
}

// ============================================================================
// CLASS RESULT BADGE COMPONENT
// ============================================================================
interface ClassBadgeProps {
  crackClass: CrackClass;
}

function ClassBadge({ crackClass }: ClassBadgeProps) {
  return (
    <span
      className="inline-flex px-3 py-1.5 rounded-lg text-sm font-semibold"
      style={{
        backgroundColor: getClassBgColor(crackClass),
        color: getClassColor(crackClass),
      }}
    >
      {crackClass}
    </span>
  );
}

// ============================================================================
// HISTORY CARD COMPONENT
// ============================================================================
interface HistoryCardProps {
  item: HistoryItem;
  isExpanded: boolean;
  onToggle: () => void;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

function HistoryCard({ item, isExpanded, onToggle, onDelete, isDeleting }: HistoryCardProps) {
  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-200"
      style={{
        backgroundColor: colors.surface,
        border: `1px solid ${colors.border}`,
        boxShadow: '0 1px 3px rgba(30, 64, 175, 0.04)',
      }}
    >
      {/* Card Header - Always Visible */}
      <button
        onClick={onToggle}
        className="w-full p-5 flex items-center gap-4 text-left transition-colors"
        style={{ backgroundColor: colors.surface }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#FAFBFC';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = colors.surface;
        }}
      >
        {/* Thumbnail */}
        <div
          className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0"
          style={{
            backgroundColor: '#F8FAFC',
            border: `1px solid ${colors.border}`,
          }}
        >
          <img
            src={item.image}
            alt="Crack classification thumbnail"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <ClassBadge crackClass={item.predictedClass} />
            <span
              className="text-lg font-bold"
              style={{ color: colors.onSurface }}
            >
              {item.confidence}%
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs" style={{ color: colors.outline }}>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {formatDate(item.timestamp)}, {formatTime(item.timestamp)}
            </span>
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              {item.model}
            </span>
          </div>
        </div>

        {/* Expand/Collapse Icon */}
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform"
          style={{ backgroundColor: '#F1F5F9' }}
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" style={{ color: colors.primary }} />
          ) : (
            <ChevronDown className="w-4 h-4" style={{ color: colors.outline }} />
          )}
        </div>
      </button>

      {/* Expandable Detail Section */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div
          className="px-5 pb-5 pt-2"
          style={{ borderTop: `1px solid ${colors.border}` }}
        >
          <div className="grid lg:grid-cols-2 gap-6 mt-4">
            {/* Image Preview */}
            <div>
              <p
                className="text-xs font-medium uppercase tracking-wide mb-3"
                style={{ color: colors.outline }}
              >
                Image Preview
              </p>
              <div
                className="rounded-lg overflow-hidden"
                style={{
                  backgroundColor: '#F8FAFC',
                  border: `1px solid ${colors.border}`,
                }}
              >
                <img
                  src={item.image}
                  alt="Full crack classification image"
                  className="w-full h-48 object-contain"
                />
              </div>
            </div>

            {/* Confidence Distribution */}
            <div>
              <p
                className="text-xs font-medium uppercase tracking-wide mb-3"
                style={{ color: colors.outline }}
              >
                Confidence Distribution
              </p>
              <div className="space-y-3">
                {item.distribution.map((dist) => (
                  <ConfidenceBar
                    key={dist.label}
                    label={dist.label}
                    value={dist.value}
                    isPredicted={dist.isPredicted}
                  />
                ))}
              </div>

              {/* Result Badge */}
              <div
                className="mt-4 p-3 rounded-lg flex items-center gap-3"
                style={{
                  backgroundColor: '#EFF6FF',
                  border: `1px solid #BFDBFE`,
                }}
              >
                <FileText className="w-4 h-4" style={{ color: colors.primary }} />
                <div>
                  <p className="text-xs font-medium" style={{ color: colors.primary }}>
                    Final Prediction
                  </p>
                  <p className="text-sm font-semibold" style={{ color: colors.onSurface }}>
                    {item.predictedClass} ({item.confidence}%)
                  </p>
                </div>
              </div>

              {/* Delete Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(item.id);
                }}
                disabled={isDeleting}
                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: '#FEE2E2',
                  color: '#EF4444',
                  border: '1px solid #FECACA',
                }}
                onMouseEnter={(e) => {
                  if (!isDeleting) e.currentTarget.style.backgroundColor = '#FCA5A5';
                }}
                onMouseLeave={(e) => {
                  if (!isDeleting) e.currentTarget.style.backgroundColor = '#FEE2E2';
                }}
              >
                {isDeleting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
                {isDeleting ? 'Menghapus...' : 'Hapus Riwayat'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// EMPTY STATE COMPONENT
// ============================================================================
interface EmptyStateProps {
  hasData?: boolean;
}

function EmptyState({ hasData = false }: EmptyStateProps) {
  if (hasData) return null;

  return (
    <div
      className="flex flex-col items-center justify-center py-20 px-6 rounded-2xl"
      style={{
        backgroundColor: colors.surface,
        border: `1px dashed ${colors.border}`,
      }}
    >
      {/* Icon */}
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: '#F1F5F9' }}
      >
        <ImageIcon className="w-8 h-8" style={{ color: colors.outline }} />
      </div>

      {/* Text */}
      <h3
        className="text-xl font-semibold mb-2"
        style={{ color: colors.onSurface }}
      >
        Belum Ada Riwayat Klasifikasi
      </h3>
      <p
        className="text-center max-w-sm mb-6"
        style={{ color: colors.onSurfaceVariant }}
      >
        Hasil klasifikasi akan muncul di sini setelah Anda melakukan analisis pada gambar retakan..
      </p>

      {/* Link to Classification */}
      <a
        href="/classification"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all"
        style={{
          backgroundColor: colors.primary,
          color: 'white',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#1E3A8A';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = colors.primary;
        }}
      >
        Mulai Klasifikasi
      </a>
    </div>
  );
}

// ============================================================================
// HISTORY LIST COMPONENT
// ============================================================================
interface HistoryListProps {
  items: HistoryItem[];
  expandedId: string | null;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  deletingId: string | null;
}

function HistoryList({ items, expandedId, onToggle, onDelete, deletingId }: HistoryListProps) {
  if (items.length === 0) {
    return <EmptyState hasData={false} />;
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <HistoryCard
          key={item.id}
          item={item}
          isExpanded={expandedId === item.id}
          onToggle={() => onToggle(item.id)}
          onDelete={onDelete}
          isDeleting={deletingId === item.id}
        />
      ))}
    </div>
  );
}

// ============================================================================
// LOADING STATE COMPONENT
// ============================================================================
function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <Loader2 className="w-10 h-10 animate-spin" style={{ color: colors.primary }} />
      <p className="text-base font-medium" style={{ color: colors.onSurfaceVariant }}>
        Loading history...
      </p>
    </div>
  );
}

// ============================================================================
// ERROR STATE COMPONENT
// ============================================================================
function ErrorState({ message }: { message: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 px-6 rounded-2xl"
      style={{
        backgroundColor: colors.surface,
        border: `1px solid #FEE2E2`,
      }}
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        style={{ backgroundColor: '#FEE2E2' }}
      >
        <AlertCircle className="w-8 h-8" style={{ color: '#EF4444' }} />
      </div>
      <h3 className="text-xl font-semibold mb-2" style={{ color: colors.onSurface }}>
        Failed to Load History
      </h3>
      <p className="text-center max-w-sm mb-6" style={{ color: colors.onSurfaceVariant }}>
        {message}
      </p>
    </div>
  );
}

// ============================================================================
// MAIN HISTORY PAGE COMPONENT
// ============================================================================
export default function HistoryPage() {
  const [historyData, setHistoryData] = useState<HistoryItem[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    historyService
      .getAll()
      .then((apiData) => {
        setHistoryData(apiData.map(apiToHistoryItem));
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message ?? 'Unknown error occurred');
        setLoading(false);
      });
  }, []);

  const handleToggle = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await historyService.delete(Number(id));
      setHistoryData((prev) => prev.filter((item) => item.id !== id));
      if (expandedId === id) {
        setExpandedId(null);
      }
    } catch {
      setError('Failed to delete record. Please try again.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div
      className="min-h-screen antialiased"
      style={{ backgroundColor: colors.background }}
    >
      <Navbar />

      {/* Main Content */}
      <main className="pt-24 lg:pt-28 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="mb-10">
            <h1
              className="text-2xl lg:text-3xl font-bold mb-3"
              style={{ color: colors.onSurface }}
            >
              Riwayat Klasifikasi
            </h1>
            <p
              className="text-base"
              style={{ color: colors.onSurfaceVariant }}
            >
              Cek hasil klasifikasi retakan yang telah disimpan sebelumnya.
            </p>
          </div>

          {/* Divider */}
          <div
            className="mb-8"
            style={{ borderTop: `1px solid ${colors.border}` }}
          />

          {/* History List */}
          {loading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState message={error} />
          ) : (
            <HistoryList
              items={historyData}
              expandedId={expandedId}
              onToggle={handleToggle}
              onDelete={handleDelete}
              deletingId={deletingId}
            />
          )}
        </div>
      </main>
    </div>
  );
}
