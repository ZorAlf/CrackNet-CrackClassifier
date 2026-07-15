/**
 * Knowledge Base for Crack Classification
 *
 * Static information retrieved by frontend after model inference.
 * Maps prediction labels to detailed crack information validated by experts.
 */

export interface CrackInformation {
  title: string;
  description: string;
  structuralStatus: string;
  risk: string;
  recommendation: string[];
}

export const crackKnowledge: Record<string, CrackInformation> = {
  Hairline: {
    title: "Hairline Crack",
    description:
      "Retakan sangat halus dengan lebar kurang dari 0,1 mm. Umumnya terjadi akibat penyusutan material, perubahan suhu, atau proses pengeringan plester yang terlalu cepat.",
    structuralStatus: "Non-Struktural",
    risk: "Risiko rendah. Tidak memengaruhi kekuatan struktur, namun tetap perlu dipantau agar tidak berkembang.",
    recommendation: [
      "Gunakan cat elastis atau wall filler.",
      "Tidak perlu pembongkaran.",
      "Lakukan inspeksi secara berkala.",
    ],
  },

  Small: {
    title: "Small Crack",
    description:
      "Retakan dengan lebar sekitar 0,1 mm hingga 1 mm. Retakan mulai terlihat jelas dan dapat menjadi jalur masuk air apabila dibiarkan.",
    structuralStatus: "Non-Struktural",
    risk: "Belum membahayakan struktur, tetapi dapat berkembang menjadi kerusakan yang lebih besar apabila tidak segera diperbaiki.",
    recommendation: [
      "Lakukan injeksi epoxy atau grouting semen.",
      "Plester ulang bagian retak.",
      "Pantau perkembangan retakan secara berkala.",
    ],
  },

  Moderate: {
    title: "Moderate Crack",
    description:
      "Retakan dengan lebar sekitar 1 mm hingga 5 mm. Retakan berpotensi berkaitan dengan masalah struktural dan memerlukan evaluasi lebih lanjut.",
    structuralStatus: "Struktural",
    risk: "Berpotensi memengaruhi kekuatan struktur dan memungkinkan masuknya air yang dapat menyebabkan korosi tulangan.",
    recommendation: [
      "Lakukan pemeriksaan oleh tenaga ahli.",
      "Gunakan epoxy mortar atau grout sesuai kebutuhan.",
      "Lakukan evaluasi kondisi struktur sebelum perbaikan permanen.",
    ],
  },
};
