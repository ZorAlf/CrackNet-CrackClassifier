import { useState, useRef, useCallback, useEffect } from 'react';
import {
  Upload,
  X,
  Loader2,
  ArrowRight,
  ImageIcon,
  Cpu,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { classifyService } from '../services/api';
import { crackKnowledge, CrackInformation } from '../data/crackKnowledge';
import CrackInformationCard from '../components/CrackInformationCard';
import RecommendationCard from '../components/RecommendationCard';
import DisclaimerCard from '../components/DisclaimerCard';
import ResultPanel from '../components/ResultPanel';

// ============================================================================
// DESIGN TOKENS - Laboratory Instrument Aesthetic
// ============================================================================
const colors = {
  primary: '#1E40AF',
  primaryLight: '#3B82F6',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  onSurface: '#0b1c30',
  onSurfaceVariant: '#444653',
  outline: '#757684',
  border: '#E2E8F0',
  accent: '#0EA5E9', // Scientific blue accent for highlights
  confidence: {
    hairline: '#94A3B8',
    small: '#64748B',
    moderate: '#475569',
  },
};

// ============================================================================
// TYPES
// ============================================================================
type ClassificationState = 'idle' | 'uploading' | 'ready' | 'classifying' | 'result' | 'error';

interface ClassificationResult {
  predictedClass: 'Hairline Crack' | 'Small Crack' | 'Moderate Crack';
  confidence: number;
  distribution: {
    label: string;
    value: number;
    isPredicted: boolean;
  }[];
}

interface FileMetadata {
  name: string;
  size: number;
  width?: number;
  height?: number;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDimension(width: number, height: number): string {
  return `${width} × ${height} px`;
}

// ============================================================================
// UPLOAD ZONE COMPONENT
// ============================================================================
interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isDragActive: boolean;
  setIsDragActive: (active: boolean) => void;
}

function UploadZone({ onFileSelect, isDragActive, setIsDragActive }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  }, [setIsDragActive]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  }, [setIsDragActive]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
    }
  }, [onFileSelect, setIsDragActive]);

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div
      className="relative flex flex-col items-center justify-center p-12 rounded-2xl border-2 border-dashed transition-all duration-200 cursor-pointer"
      style={{
        borderColor: isDragActive ? colors.primary : colors.border,
        backgroundColor: isDragActive ? '#EFF6FF' : '#FAFAFA',
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/jpg"
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Upload Icon */}
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors"
        style={{
          backgroundColor: isDragActive ? colors.primary : '#F1F5F9',
        }}
      >
        <Upload
          className="w-8 h-8 transition-colors"
          style={{ color: isDragActive ? 'white' : colors.outline }}
        />
      </div>

      {/* Text */}
      <p
        className="text-lg font-medium mb-2"
        style={{ color: colors.onSurface }}
      >
        {isDragActive ? 'Lepaskan file di sini' : 'Drop citra retakan di sini'}
      </p>
      <p
        className="text-sm mb-4"
        style={{ color: colors.onSurfaceVariant }}
      >
        atau klik untuk memilih file
      </p>

      {/* File constraints */}
      <p
        className="text-xs px-3 py-1.5 rounded-lg"
        style={{ backgroundColor: '#F1F5F9', color: colors.outline }}
      >
        JPG, PNG, JPEG · Maksimal 10MB
      </p>
    </div>
  );
}

// ============================================================================
// IMAGE PREVIEW COMPONENT
// ============================================================================
interface ImagePreviewProps {
  file: File;
  metadata: FileMetadata;
  onRemove: () => void;
}

function ImagePreview({ file, onRemove }: ImagePreviewProps) {
  const imageUrl = URL.createObjectURL(file);

  useEffect(() => {
    return () => URL.revokeObjectURL(imageUrl);
  }, [imageUrl]);

  return (
    <div className="relative">
      {/* Image */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          backgroundColor: '#F8FAFC',
          border: `1px solid ${colors.border}`,
        }}
      >
        <img
          src={imageUrl}
          alt="Uploaded crack image"
          className="w-full h-full object-contain"
          style={{ maxHeight: '320px' }}
        />
      </div>

      {/* Remove button */}
      <button
        onClick={onRemove}
        className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm"
        style={{
          backgroundColor: colors.surface,
          border: `1px solid ${colors.border}`,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#FEE2E2';
          e.currentTarget.style.borderColor = '#FCA5A5';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = colors.surface;
          e.currentTarget.style.borderColor = colors.border;
        }}
      >
        <X className="w-4 h-4" style={{ color: colors.onSurfaceVariant }} />
      </button>
    </div>
  );
}

// ============================================================================
// FILE INFO COMPONENT
// ============================================================================
interface FileInfoProps {
  metadata: FileMetadata;
}

function FileInfo({ metadata }: FileInfoProps) {
  return (
    <div
      className="px-4 py-3 rounded-xl"
      style={{ backgroundColor: '#F8FAFC', border: `1px solid ${colors.border}` }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: '#EFF6FF' }}
        >
          <ImageIcon className="w-5 h-5" style={{ color: colors.primary }} />
        </div>
        <div className="flex-1 min-w-0">
          <p
            className="text-sm font-medium truncate"
            style={{ color: colors.onSurface }}
          >
            {metadata.name}
          </p>
          <p className="text-xs" style={{ color: colors.outline }}>
            {formatFileSize(metadata.size)}
            {metadata.width && metadata.height && ` · ${formatDimension(metadata.width, metadata.height)}`}
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// CLASSIFICATION BUTTON COMPONENT
// ============================================================================
interface ClassificationButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

function ClassificationButton({ onClick, disabled }: ClassificationButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full py-4 px-6 rounded-xl font-semibold text-base transition-all flex items-center justify-center gap-3"
      style={{
        backgroundColor: isHovered ? '#1E3A8A' : colors.primary,
        color: 'white',
        opacity: disabled ? 0.5 : 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      Klasifikasi
      <ArrowRight className="w-5 h-5" />
    </button>
  );
}

// ============================================================================
// LOADING OVERLAY COMPONENT
// ============================================================================
interface LoadingOverlayProps {
  progress: number;
}

function LoadingOverlay({ progress }: LoadingOverlayProps) {
  return (
    <div className="space-y-6">
      {/* Status */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-3 mb-3">
          <Loader2
            className="w-6 h-6 animate-spin"
            style={{ color: colors.primary }}
          />
          <span
            className="text-lg font-medium"
            style={{ color: colors.onSurface }}
          >
            Menganalisis...
          </span>
        </div>

        {/* Progress bar */}
        <div className="space-y-2">
          <div
            className="h-2 rounded-full overflow-hidden"
            style={{ backgroundColor: '#F1F5F9' }}
          >
            <div
              className="h-full rounded-full transition-all duration-300 ease-out"
              style={{
                width: `${progress}%`,
                backgroundColor: colors.primary,
              }}
            />
          </div>
          <p className="text-sm" style={{ color: colors.outline }}>
            {progress}%
          </p>
        </div>
      </div>

      {/* Model info */}
      <div
        className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl"
        style={{ backgroundColor: '#F8FAFC', border: `1px solid ${colors.border}` }}
      >
        <Cpu className="w-4 h-4" style={{ color: colors.primary }} />
        <span className="text-sm" style={{ color: colors.onSurfaceVariant }}>
          Running Swin Transformer inference
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// RESET BUTTON COMPONENT — Primary CTA
// ============================================================================
interface ResetButtonProps {
  onClick: () => void;
}

function ResetButton({ onClick }: ResetButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-xl font-semibold text-sm transition-all duration-200"
      style={{
        backgroundColor: isHovered ? '#1E3A8A' : colors.primary,
        color: '#FFFFFF',
        boxShadow: isHovered
          ? '0 4px 12px rgba(30, 64, 175, 0.3)'
          : '0 1px 3px rgba(30, 64, 175, 0.1)',
      }}
    >
      <RotateCcw className="w-4 h-4" />
      Klasifikasi Citra Baru
    </button>
  );
}

// ============================================================================
// CLASSIFICATION CARD COMPONENT
// ============================================================================
interface ClassificationCardProps {
  state: ClassificationState;
  file: File | null;
  metadata: FileMetadata | null;
  progress: number;
  result: ClassificationResult | null;
  knowledge: CrackInformation | null;
  errorMessage?: string;
  onFileSelect: (file: File, metadata: FileMetadata) => void;
  onRemove: () => void;
  onClassify: () => void;
  onReset: () => void;
}

function ClassificationCard({
  state,
  file,
  metadata,
  progress,
  result,
  knowledge,
  errorMessage,
  onFileSelect,
  onRemove,
  onClassify,
  onReset,
}: ClassificationCardProps) {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleFileSelect = (selectedFile: File) => {
    const img = new window.Image();
    img.onload = () => {
      onFileSelect(selectedFile, {
        name: selectedFile.name,
        size: selectedFile.size,
        width: img.width,
        height: img.height,
      });
    };
    img.onerror = () => {
      onFileSelect(selectedFile, {
        name: selectedFile.name,
        size: selectedFile.size,
      });
    };
    img.src = URL.createObjectURL(selectedFile);
  };

  // Left column: Image area
  const renderLeftColumn = () => {
    if (state === 'idle') {
      return (
        <UploadZone
          onFileSelect={handleFileSelect}
          isDragActive={isDragActive}
          setIsDragActive={setIsDragActive}
        />
      );
    }

    if (state === 'uploading' || state === 'ready') {
      return (
        <ImagePreview
          file={file!}
          metadata={metadata!}
          onRemove={onRemove}
        />
      );
    }

    if (state === 'classifying') {
      return (
        <ImagePreview
          file={file!}
          metadata={metadata!}
          onRemove={() => {}} // Disabled during classification
        />
      );
    }

    if (state === 'result') {
      return (
        <div className="space-y-3">
          <ImagePreview
            file={file!}
            metadata={metadata!}
            onRemove={onReset}
          />
          {knowledge && (
            <CrackInformationCard information={knowledge} />
          )}
        </div>
      );
    }

    return null;
  };

  // Right column: Action/info area
  const renderRightColumn = () => {
    if (state === 'idle') {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
            style={{ backgroundColor: '#F1F5F9' }}
          >
            <ImageIcon className="w-7 h-7" style={{ color: colors.outline }} />
          </div>
          <p className="text-sm" style={{ color: colors.onSurfaceVariant }}>
            Unggah citra retakan untuk memulai klasifikasi
          </p>
        </div>
      );
    }

    if (state === 'uploading' || state === 'ready') {
      return (
        <div className="space-y-4">
          <FileInfo metadata={metadata!} />
          <ClassificationButton onClick={onClassify} />
        </div>
      );
    }

    if (state === 'classifying') {
      return (
        <LoadingOverlay progress={progress} />
      );
    }

    if (state === 'result') {
      return (
        <div className="flex flex-col h-full">
          <div className="flex-1 space-y-5">
            <ResultPanel result={result!} />
            {knowledge && (
              <div className="space-y-4">
                <RecommendationCard recommendations={knowledge.recommendation} />
                <DisclaimerCard />
              </div>
            )}
          </div>
          <div className="mt-auto pt-4">
            <ResetButton onClick={onReset} />
          </div>
        </div>
      );
    }

    if (state === 'error') {
      return (
        <div
          className="flex flex-col items-center justify-center text-center gap-4 p-6 rounded-xl"
          style={{
            backgroundColor: '#FEF2F2',
            border: '1px solid #FECACA',
          }}
        >
          <AlertCircle className="w-10 h-10" style={{ color: '#EF4444' }} />
          <div>
            <p className="font-semibold mb-1" style={{ color: colors.onSurface }}>
              Klasifikasi Gagal
            </p>
            <p className="text-sm" style={{ color: '#991B1B' }}>
              {errorMessage ?? 'Terjadi kesalahan saat memproses citra.'}
            </p>
          </div>
          <ResetButton onClick={onReset} />
        </div>
      );
    }

    return null;
  };

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        backgroundColor: colors.surface,
        boxShadow: '0 4px 6px -1px rgba(30, 64, 175, 0.05), 0 2px 4px -2px rgba(30, 64, 175, 0.05)',
        border: `1px solid ${colors.border}`,
      }}
    >
      {/* Card Header */}
      <div
        className="px-6 py-4"
        style={{
          backgroundColor: '#F8FAFC',
          borderBottom: `1px solid ${colors.border}`,
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: colors.primary }}
          >
            <Cpu className="w-4 h-4 text-white" />
          </div>
          <div>
            <h2
              className="text-base font-semibold"
              style={{ color: colors.onSurface }}
            >
              Klasifikasi Retakan
            </h2>
            <p className="text-xs" style={{ color: colors.outline }}>
              Swin Transformer
            </p>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Image + Info (stacked) */}
          <div>
            {renderLeftColumn()}
          </div>

          {/* Right: Results + Recommendations + Button */}
          <div className="flex flex-col min-h-[280px]">
            {renderRightColumn()}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN CLASSIFICATION PAGE COMPONENT
// ============================================================================
export default function ClassificationPage() {
  const [state, setState] = useState<ClassificationState>('idle');
  const [file, setFile] = useState<File | null>(null);
  const [metadata, setMetadata] = useState<FileMetadata | null>(null);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // Map full predictedClass label to abbreviated key for knowledge base lookup
  const fullLabelToKey: Record<string, string> = {
    'Hairline Crack': 'Hairline',
    'Small Crack': 'Small',
    'Moderate Crack': 'Moderate',
  };

  // Derived knowledge from prediction result (null-safe)
  const knowledge = result ? crackKnowledge[fullLabelToKey[result.predictedClass] ?? ''] ?? null : null;

  const handleFileSelect = (selectedFile: File, fileMetadata: FileMetadata) => {
    setFile(selectedFile);
    setMetadata(fileMetadata);
    setState('ready');
  };

  const handleRemove = () => {
    setFile(null);
    setMetadata(null);
    setResult(null);
    setProgress(0);
    setState('idle');
  };

  const handleClassify = async () => {
    if (!file) return;

    setState('classifying');
    setProgress(0);
    setResult(null);

    try {
      const classificationResult = await classifyService.classify(file);
      setProgress(100);
      setResult(classificationResult);
      setState('result');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Klasifikasi gagal');
      setState('error');
    }
  };

  const handleReset = () => {
    setFile(null);
    setMetadata(null);
    setResult(null);
    setProgress(0);
    setErrorMessage('');
    setState('idle');
  };

  return (
    <div
      className="min-h-screen antialiased"
      style={{ backgroundColor: colors.background }}
    >
      {/* Smooth Scroll */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <Navbar />

      {/* Main Content */}
      <main className="pt-24 lg:pt-28 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1
              className="text-3xl lg:text-4xl font-bold mb-4"
              style={{ color: colors.onSurface }}
            >
              Klasifikasi{' '}
              <span style={{ color: colors.primary }}>Tingkat Keparahan</span>{' '}
              Retakan Bangunan
            </h1>
            <p
              className="text-lg max-w-2xl mx-auto"
              style={{ color: colors.onSurfaceVariant }}
            >
              Unggah citra retakan bangunan untuk diklasifikasikan ke dalam
              kategori Hairline, Small, atau Moderate Crack.
            </p>
          </div>

          {/* Classification Card */}
          <ClassificationCard
            state={state}
            file={file}
            metadata={metadata}
            progress={progress}
            result={result}
            knowledge={knowledge}
            errorMessage={errorMessage}
            onFileSelect={handleFileSelect}
            onRemove={handleRemove}
            onClassify={handleClassify}
            onReset={handleReset}
          />
        </div>
      </main>
    </div>
  );
}
