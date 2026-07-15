import { Info } from 'lucide-react';

const colors = {
  border: '#E2E8F0',
  outline: '#757684',
};

const DISCLAIMER_TEXT =
  'Rekomendasi yang ditampilkan merupakan panduan awal berdasarkan hasil validasi Dosen Teknik Sipil.';

export default function DisclaimerCard() {
  return (
    <div
      className="flex items-start gap-2.5 px-4 py-3 rounded-lg"
      style={{
        backgroundColor: '#F8FAFC',
        border: `1px solid ${colors.border}`,
      }}
    >
      <Info
        className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
        style={{ color: colors.outline }}
      />
      <p
        className="text-xs leading-relaxed"
        style={{ color: colors.outline }}
      >
        {DISCLAIMER_TEXT}
      </p>
    </div>
  );
}
