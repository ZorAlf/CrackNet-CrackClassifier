import { Link } from 'react-router-dom';
import {
  Upload,
  FileCheck,
  Eye,
} from 'lucide-react';
import Navbar from '../components/Navbar';

// Import crack images
import hairlineCrack from '../assets/images/hero/hairline-crack.jpg';
import smallCrack from '../assets/images/hero/small-crack.jpg';
import moderateCrack from '../assets/images/hero/moderate-crack.jpg';

// ============================================================================
// DESIGN TOKENS - From DESIGN.md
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
  warning: '#F47920',
};

// ============================================================================
// HERO SECTION
// ============================================================================
function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative py-16 lg:py-20"
      style={{ backgroundColor: colors.background }}
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">

            {/* Headline */}
            <h1
              className="text-3xl sm:text-4xl lg:text-4xl font-bold leading-tight"
              style={{ color: colors.onSurface }}
            >
              Klasifikasi {' '}
              <span style={{ color: colors.primary }}>Tingkat Keparahan</span>{' '}
              Retaka Bangunan
            </h1>

            {/* Description */}
            <p
              className="text-lg lg:text-xl leading-relaxed max-w-xl"
              style={{ color: colors.onSurfaceVariant }}
            >
              Alat klasifikasi otomatis berbasis deep learning untuk mengidentifikasi
              tingkat keparahan retakan pada bangunan. Model dikembangkan dari penelitian
              akademik menggunakan arsitektur Swin Transformer.
            </p>

            {/* CTA Button */}
            <Link
              to="/classification"
              className="inline-flex items-center gap-2 px-6 py-3 text-base font-semibold rounded-xl transition-all"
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
            </Link>
          </div>

          {/* Right - App Preview Mockup */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main Card */}
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  backgroundColor: colors.surface,
                  boxShadow: '0 4px 6px -1px rgba(30, 64, 175, 0.05), 0 2px 4px -2px rgba(30, 64, 175, 0.05)',
                  border: `1px solid ${colors.border}`,
                }}
              >
                {/* Mockup Header */}
                <div
                  className="flex items-center gap-2 px-4 py-3"
                  style={{ backgroundColor: '#F8FAFC', borderBottom: `1px solid ${colors.border}` }}
                >
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#CBD5E1' }} />
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#CBD5E1' }} />
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#CBD5E1' }} />
                  </div>
                  <div className="flex-1 text-center">
                    <span
                      className="text-xs font-medium"
                      style={{ color: colors.outline }}
                    >
                      CrackNet - Klasifikasi
                    </span>
                  </div>
                </div>

                {/* Mockup Content */}
                <div className="p-6 space-y-4">
                  {/* Section Label */}
                  <p
                    className="text-xs font-medium mb-3"
                    style={{ color: colors.outline }}
                  >
                    Contoh Citra Retakan Penelitian
                  </p>

                  {/* Image Grid - 3 crack images with badges */}
                  <div className="grid grid-cols-3 gap-2">
                    {/* Hairline Crack */}
                    <div className="relative aspect-square rounded-lg overflow-hidden">
                      <img
                        src={hairlineCrack}
                        alt="Hairline Crack"
                        className="w-full h-full"
                        style={{ objectFit: 'cover' }}
                      />
                      <span
                        className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold"
                        style={{
                          backgroundColor: '#10B981',
                          color: 'white',
                        }}
                      >
                        Hairline
                      </span>
                    </div>

                    {/* Small Crack */}
                    <div className="relative aspect-square rounded-lg overflow-hidden">
                      <img
                        src={smallCrack}
                        alt="Small Crack"
                        className="w-full h-full"
                        style={{ objectFit: 'cover' }}
                      />
                      <span
                        className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold"
                        style={{
                          backgroundColor: '#F59E0B',
                          color: 'white',
                        }}
                      >
                        Small
                      </span>
                    </div>

                    {/* Moderate Crack */}
                    <div className="relative aspect-square rounded-lg overflow-hidden">
                      <img
                        src={moderateCrack}
                        alt="Moderate Crack"
                        className="w-full h-full"
                        style={{ objectFit: 'cover' }}
                      />
                      <span
                        className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded text-[10px] font-semibold"
                        style={{
                          backgroundColor: '#EF4444',
                          color: 'white',
                        }}
                      >
                        Moderate
                      </span>
                    </div>
                  </div>

                  {/* Result Preview */}
                  <div
                    className="rounded-xl p-4"
                    style={{ backgroundColor: '#EFF6FF', border: `1px solid #BFDBFE` }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: colors.primary }}
                      >
                        <Eye className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p
                          className="text-xs font-medium"
                          style={{ color: colors.primary }}
                        >
                          Hasil Klasifikasi
                        </p>
                        <p className="text-base font-semibold" style={{ color: colors.onSurface }}>
                          Moderate Crack
                        </p>
                      </div>
                      <div className="text-right">
                        <p
                          className="text-2xl font-bold"
                          style={{ color: colors.primary }}
                        >
                          87%
                        </p>
                        <p className="text-xs" style={{ color: colors.outline }}>
                          confidence
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Confidence Bars */}
                  <div className="space-y-2">
                    {[
                      { label: 'Hairline', percent: 8, color: '#10B981' },
                      { label: 'Small', percent: 31, color: '#F59E0B' },
                      { label: 'Moderate', percent: 87, color: '#EF4444' },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3">
                        <span
                          className="w-16 text-xs"
                          style={{ color: colors.onSurfaceVariant }}
                        >
                          {item.label}
                        </span>
                        <div
                          className="flex-1 h-2 rounded-full overflow-hidden"
                          style={{ backgroundColor: '#F1F5F9' }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${item.percent}%`,
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                        <span
                          className="w-10 text-xs font-medium text-right"
                          style={{ color: colors.onSurfaceVariant }}
                        >
                          {item.percent}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// HOW IT WORKS SECTION
// ============================================================================
function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Upload,
      title: 'Unggah Citra Retakan',
      description:
        'Pilih dan unggah citra retakan bangunan yang ingin diklasifikasi. Sistem mendukung format JPG, PNG, dan JPEG.',
    },
    {
      number: '02',
      icon: Eye,
      title: 'Proses Klasifikasi',
      description:
        'Model deep learning akan menganalisis citra secara otomatis dan menentukan tingkat keparahan retakan.',
    },
    {
      number: '03',
      icon: FileCheck,
      title: 'Tampilkan Hasil',
      description:
        'Lihat hasil klasifikasi beserta distribusi kepercayaan (confidence) untuk setiap kategori.',
    },
  ];

  return (
    <section
      id="klasifikasi"
      style={{ backgroundColor: colors.surface }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="text-center mb-16">
          <h2
            className="text-3xl lg:text-4xl font-bold mb-4"
            style={{ color: colors.onSurface }}
          >
            Cara Kerja
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: colors.onSurfaceVariant }}
          >
            Proses klasifikasi dalam tiga langkah sederhana
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Step Card */}
              <div
                className="relative p-8 rounded-2xl transition-all duration-300"
                style={{
                  backgroundColor: colors.surface,
                  boxShadow: '0 4px 6px -1px rgba(30, 64, 175, 0.05)',
                  border: `1px solid ${colors.border}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(30, 64, 175, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(30, 64, 175, 0.05)';
                }}
              >
                {/* Step Number */}
                <div
                  className="absolute -top-4 left-8 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: colors.primary }}
                >
                  <span className="text-white font-bold text-sm">{step.number}</span>
                </div>

                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 mt-4"
                  style={{ backgroundColor: '#F1F5F9' }}
                >
                  <step.icon className="w-7 h-7" style={{ color: colors.primary }} />
                </div>

                {/* Content */}
                <h3
                  className="text-xl font-semibold mb-3"
                  style={{ color: colors.onSurface }}
                >
                  {step.title}
                </h3>
                <p
                  className="leading-relaxed"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  {step.description}
                </p>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10"
                  >
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{
                        backgroundColor: colors.surface,
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                        border: `1px solid ${colors.border}`,
                      }}
                    >
                      <span style={{ color: colors.outline }}>→</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// MAIN LANDING PAGE COMPONENT
// ============================================================================
export default function LandingPage() {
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
      <HeroSection />
      <HowItWorks />
    </div>
  );
}
