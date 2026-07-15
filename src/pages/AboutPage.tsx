import Navbar from '../components/Navbar';
import hairlineCrack from '../assets/images/crack-categories/hairline-crack.jpg';
import smallCrack from '../assets/images/crack-categories/small-crack.jpg';
import moderateCrack from '../assets/images/crack-categories/moderate-crack.jpg';

// ============================================================================
// DESIGN TOKENS - Consistent with Landing Page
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
};

// ============================================================================
// SECTION 1 — OVERVIEW
// ============================================================================
function OverviewSection() {
  return (
    <section id="overview">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl space-y-6">
          {/* Heading */}
          <h1
            className="text-3xl sm:text-4xl lg:text-4xl font-bold leading-tight"
            style={{ color: colors.onSurface }}
          >
            Tentang Penelitian
          </h1>

          {/* Subheading */}
          <h2
            className="text-lg sm:text-xl lg:text-2xl font-medium leading-relaxed"
            style={{ color: colors.onSurfaceVariant }}
          >
            Sistem Klasifikasi Tingkat Keparahan Retakan Bangunan Berbasis Deep Learning
          </h2>

          {/* Paragraph */}
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: colors.onSurfaceVariant }}
          >
            Crack Classifier merupakan implementasi hasil penelitian yang mengembangkan
            sistem klasifikasi tingkat keparahan retakan bangunan menggunakan teknologi
            deep learning. Aplikasi ini dirancang untuk mengidentifikasi kategori
            retakan berdasarkan citra yang diunggah pengguna sebagai bentuk implementasi
            model terbaik hasil penelitian.
          </p>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 2 — KATEGORI RETAKAN (Gallery Layout)
// ============================================================================
interface CrackCategory {
  title: string;
  image: string;
  description: string;
}

const crackCategories: CrackCategory[] = [
  {
    title: 'Hairline Crack',
    image: hairlineCrack,
    description:
      'Retakan sangat tipis seperti rambut dengan lebar kurang dari 0,1 mm. Umumnya hanya muncul pada permukaan dan belum menunjukkan kerusakan struktural yang signifikan.',
  },
  {
    title: 'Small Crack',
    image: smallCrack,
    description:
      'Retakan dengan lebar sekitar 0,1–1 mm yang menunjukkan tingkat kerusakan ringan hingga sedang dan memerlukan pemantauan lebih lanjut.',
  },
  {
    title: 'Moderate Crack',
    image: moderateCrack,
    description:
      'Retakan dengan lebar 1 mm-5 mm yang menunjukkan tingkat kerusakan lebih serius sehingga memerlukan inspeksi lebih lanjut.',
  },
];

function CrackCategoriesSection() {
  return (
    <section id="kategori-retakan">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <h2
            className="text-2xl sm:text-3xl lg:text-3xl font-bold mb-4"
            style={{ color: colors.onSurface }}
          >
            Kategori Retakan
          </h2>
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: colors.onSurfaceVariant }}
          >
            Sistem mengklasifikasikan tingkat keparahan retakan bangunan ke dalam tiga
            kategori berdasarkan karakteristik visual dan tingkat kerusakannya.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {crackCategories.map((category) => (
            <div
              key={category.title}
              className="relative overflow-hidden group cursor-pointer"
              style={{ aspectRatio: '4 / 3' }}
            >
              {/* Image */}
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0.2) 60%, rgba(0, 0, 0, 0.1) 100%)',
                }}
              />

              {/* Hover Content - Positioned above title */}
              <div className="absolute inset-x-0 bottom-16 sm:bottom-20 p-5 sm:p-6">
                <p
                  className="text-sm text-white/90 leading-relaxed opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                  style={{}}
                >
                  {category.description}
                </p>
              </div>

              {/* Title - Fixed at bottom as footer */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <h3
                  className="text-lg font-semibold text-white"
                  style={{}}
                >
                  {category.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 3 — MODEL DEEP LEARNING YANG DIEVALUASI
// ============================================================================
interface ModelFeature {
  title: string;
  description: string;
}

interface ModelCard {
  title: string;
  subtitle: string;
  features: ModelFeature[];
  isSelected?: boolean;
}

const models: ModelCard[] = [
  {
    title: 'MobileNetV2',
    subtitle: 'Convolutional Neural Network (CNN)',
    features: [
      {
        title: 'Depthwise Separable Convolution',
        description:
          'Memisahkan proses konvolusi sehingga model menjadi lebih ringan dan efisien.',
      },
      {
        title: 'Lightweight Architecture',
        description:
          'Dirancang untuk kebutuhan komputasi yang lebih rendah dengan tetap mempertahankan performa klasifikasi.',
      },
      {
        title: 'Efficient Feature Extraction',
        description:
          'Mengekstraksi fitur visual seperti tekstur dan pola retakan secara efisien.',
      },
      {
        title: 'Local Feature Representation',
        description:
          'Berfokus pada pembelajaran karakteristik visual lokal melalui operasi konvolusi.',
      },
    ],
  },
  {
    title: 'Swin Transformer',
    subtitle: 'Vision Transformer (ViT)',
    features: [
      {
        title: 'Window-based Self-Attention',
        description:
          'Melakukan self-attention pada area lokal sehingga lebih efisien dibandingkan Vision Transformer konvensional.',
      },
      {
        title: 'Hierarchical Feature Learning',
        description:
          'Mempelajari representasi fitur secara bertingkat mulai dari pola sederhana hingga kompleks.',
      },
      {
        title: 'Global Context Understanding',
        description:
          'Mampu memahami hubungan antar area pada citra sehingga interpretasi visual menjadi lebih menyeluruh.',
      },
      {
        title: 'Superior Classification Performance',
        description:
          'Dipilih sebagai model implementasi karena memberikan performa klasifikasi terbaik berdasarkan hasil evaluasi penelitian.',
      },
    ],
    isSelected: true,
  },
];

function ModelsSection() {
  return (
    <section id="model-dievaluasi">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <h2
            className="text-2xl sm:text-3xl lg:text-3xl font-bold mb-4"
            style={{ color: colors.onSurface }}
          >
            Model Deep Learning yang Dievaluasi
          </h2>
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: colors.onSurfaceVariant }}
          >
            Selama proses penelitian, dua arsitektur deep learning dievaluasi untuk
            membandingkan performa dalam mengklasifikasikan tingkat keparahan retakan
            bangunan. Hasil evaluasi digunakan untuk menentukan model terbaik yang akan
            diimplementasikan pada aplikasi.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {models.map((model) => (
            <div
              key={model.title}
              className="relative rounded-2xl p-6 lg:p-8"
              style={{
                backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`,
                boxShadow: '0 1px 3px rgba(30, 64, 175, 0.05)',
              }}
            >
              {/* Badge - Model Terpilih */}
              {model.isSelected && (
                <div
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: colors.primary,
                    color: 'white',
                  }}
                >
                  Model Terpilih
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <h3
                  className="text-xl lg:text-2xl font-bold mb-2"
                  style={{ color: colors.onSurface }}
                >
                  {model.title}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: colors.onSurfaceVariant }}
                >
                  {model.subtitle}
                </p>
              </div>

              {/* Features List */}
              <ul className="space-y-4">
                {model.features.map((feature, index) => (
                  <li key={index} className="flex gap-3">
                    {/* Check Icon */}
                    <div
                      className="flex-shrink-0 w-5 h-5 rounded-full mt-0.5 flex items-center justify-center"
                      style={{ backgroundColor: colors.secondary }}
                    >
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    {/* Content */}
                    <div>
                      <p
                        className="font-medium mb-1"
                        style={{ color: colors.onSurface }}
                      >
                        {feature.title}
                      </p>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: colors.onSurfaceVariant }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 4 — HASIL PEMILIHAN MODEL
// ============================================================================
function ModelResultSection() {
  return (
    <section id="hasil-pemilihan">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <h2
            className="text-2xl sm:text-3xl lg:text-3xl font-bold mb-4"
            style={{ color: colors.onSurface }}
          >
            Hasil Pemilihan Model
          </h2>
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: colors.onSurfaceVariant }}
          >
            Setelah dilakukan proses pelatihan dan evaluasi terhadap kedua model deep
            learning, dipilih satu model dengan performa terbaik untuk diimplementasikan
            pada aplikasi.
          </p>
        </div>

        {/* Content Grid - Left: Card, Right: Explanation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left: Model Card */}
          <div
            className="rounded-2xl p-6 lg:p-8"
            style={{
              backgroundColor: colors.surface,
              border: `1px solid ${colors.border}`,
              boxShadow: '0 1px 3px rgba(30, 64, 175, 0.05)',
            }}
          >
            {/* Badge */}
            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
              style={{
                backgroundColor: colors.secondary,
                color: 'white',
              }}
            >
              Model Implementasi
            </div>

            {/* Title */}
            <h3
              className="text-xl lg:text-2xl font-bold mb-6"
              style={{ color: colors.onSurface }}
            >
              Swin Transformer
            </h3>

            {/* Metric */}
            <div className="mb-4">
              <p
                className="text-sm font-medium mb-2"
                style={{ color: colors.onSurfaceVariant }}
              >
                Accuracy
              </p>
              <p
                className="text-5xl lg:text-6xl font-bold"
                style={{ color: colors.primary }}
              >
                88%
              </p>
            </div>

            {/* Description */}
            <p
              className="text-sm leading-relaxed"
              style={{ color: colors.outline }}
            >
              Model yang diintegrasikan ke dalam aplikasi CrackNet.
            </p>
          </div>

          {/* Right: Explanation */}
          <div>
            <h3
              className="text-lg lg:text-xl font-semibold mb-4"
              style={{ color: colors.onSurface }}
            >
              Mengapa Swin Transformer Dipilih?
            </h3>
            <p
              className="text-base leading-relaxed"
              style={{ color: colors.onSurfaceVariant }}
            >
              Berdasarkan hasil evaluasi pada penelitian, Swin Transformer memperoleh
              performa klasifikasi yang lebih baik dibandingkan MobileNetV2. Kemampuannya
              dalam mempelajari hubungan spasial melalui mekanisme self-attention
              memungkinkan model mengenali karakteristik retakan secara lebih efektif.
              Oleh karena itu, Swin Transformer dipilih sebagai model yang
              diimplementasikan pada aplikasi CrackNet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// SECTION 5 — REFERENSI PENELITIAN
// ============================================================================
interface Reference {
  title: string;
  authors: string;
  year: string;
  publisher: string;
  doi: string;
}

const references: Reference[] = [
  {
    title:
      'Automated Multi-Class Concrete Crack Detection and Severity Classification Using CNN-Based Deep Learning',
    authors: 'W. Bukaita, K. Vankudothu, J. Khan',
    year: '2025',
    publisher: 'American Journal of Civil Engineering (Volume 13, Issue 4)',
    doi: 'https://doi.org/10.11648/j.ajce.20251304.12',
  },
  {
    title:
      'Klasifikasi Otomatis Tingkat Kerusakan Retak Bangunan pada Citra Digital Menggunakan MobileNetV2 dan Augmentasi Data',
    authors: 'R. Sardika, W. Widhiarso',
    year: '2025',
    publisher: 'Arcitech: Journal of Computer Science and Artificial Intelligence',
    doi: 'https://doi.org/10.29240/arcitech.v5i1.13938',
  },
  {
    title:
      'Swin Transformer: Hierarchical Vision Transformer using Shifted Windows',
    authors: 'Z. Liu, Y. Lin, Y. Cao et al.',
    year: '2021',
    publisher: 'IEEE/CVF International Conference on Computer Vision',
    doi: 'https://doi.org/10.48550/arXiv.2103.14030',
  },
  {
    title:
      'Classification of Cracked Concrete Images Using Convolutional Neural Algorithm',
    authors: 'F. Lumbanraja, R. Ekananda',
    year: '2022',
    publisher: 'AIP Conference Proceedings',
    doi: 'https://doi.org/10.1063/5.0103114',
  },
  {
    title:
      'An Improved Transformer-Based Concrete Crack Classification Method',
    authors: 'G. Ye, W. Dai, J. Tao et al.',
    year: '2024',
    publisher: 'Scientific Reports',
    doi: 'https://doi.org/10.1038/s41598-024-54835-x',
  },
  {
    title:
      'Optimizing Concrete Crack Detection: An Attention-Based SWIN U-Net Approach',
    authors: 'A. Sarhadi, M. Ravanshadnia, M. Ghanbari et al.',
    year: '2024',
    publisher: 'IEEE Access',
    doi: 'https://doi.org/10.1109/ACCESS.2024.3403389',
  },
];

function ReferencesSection() {
  return (
    <section id="referensi">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <h2
            className="text-2xl sm:text-3xl lg:text-3xl font-bold mb-4"
            style={{ color: colors.onSurface }}
          >
            Referensi Penelitian
          </h2>
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: colors.onSurfaceVariant }}
          >
            Penelitian ini disusun dengan mengacu pada berbagai publikasi ilmiah yang
            membahas klasifikasi retakan bangunan, deep learning, convolutional neural
            network (CNN), serta Vision Transformer. Berikut merupakan beberapa referensi
            utama yang menjadi landasan penelitian.
          </p>
        </div>

        {/* References Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {references.map((ref, index) => (
            <a
              key={index}
              href={ref.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-2xl p-6 transition-all duration-200"
              style={{
                backgroundColor: colors.surface,
                border: `1px solid ${colors.border}`,
                boxShadow: '0 1px 3px rgba(30, 64, 175, 0.05)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow =
                  '0 4px 6px -1px rgba(30, 64, 175, 0.1)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow =
                  '0 1px 3px rgba(30, 64, 175, 0.05)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Title */}
              <h3
                className="text-base lg:text-lg font-semibold mb-3 leading-snug"
                style={{ color: colors.onSurface }}
              >
                {ref.title}
              </h3>

              {/* Authors */}
              <p
                className="text-sm mb-2"
                style={{ color: colors.onSurfaceVariant }}
              >
                {ref.authors}
              </p>

              {/* Year & Publisher */}
              <p
                className="text-sm"
                style={{ color: colors.outline }}
              >
                {ref.year} — {ref.publisher}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// MAIN ABOUT PAGE COMPONENT
// ============================================================================
export default function AboutPage() {
  return (
    <div
      className="antialiased"
      style={{ backgroundColor: colors.background }}
    >
      <Navbar />
      <OverviewSection />
      {/* Section Divider */}
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ borderTop: `1px solid ${colors.border}` }}
      />
      <CrackCategoriesSection />
      {/* Section Divider */}
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ borderTop: `1px solid ${colors.border}` }}
      />
      <ModelsSection />
      {/* Section Divider */}
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ borderTop: `1px solid ${colors.border}` }}
      />
      <ModelResultSection />
      {/* Section Divider */}
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        style={{ borderTop: `1px solid ${colors.border}` }}
      />
      <ReferencesSection />
    </div>
  );
}
