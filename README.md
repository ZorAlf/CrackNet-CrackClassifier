# CrackNet — Klasifikasi Retakan Bangunan

Aplikasi web untuk mengklasifikasikan tingkat keparahan retakan pada bangunan. Model dikembangkan dari penelitian akademik menggunakan arsitektur Swin Transformer, dengan hasil akurasi 88% pada dataset uji.

---

## Struktur Proyek

```
TA/
├── backend/              # Flask API
│   ├── app.py
│   ├── config.py
│   ├── database/          # SQLite + SQLAlchemy
│   ├── routes/           # API endpoints
│   ├── services/         # Inference service
│   └── model_weights/    # Bobot model (tidak di-commit)
│
├── src/                  # Frontend React + TypeScript
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── assets/
│
├── public/
└── ...file konfigurasi
```

---

## Kategori Retakan

| Kategori    | Lebar      | Keterangan                                              |
|-------------|------------|----------------------------------------------------------|
| Hairline    | < 0.1 mm   | Retakan sangat tipis, umumnya tidak signifikan secara struktural |
| Small       | 0.1–1 mm   | Kerusakan ringan-sedang, perlu pemantauan               |
| Moderate    | 1–5 mm     | Kerusakan serius, perlu inspeksi lebih lanjut            |

---

## Cara Menjalankan

### Frontend

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

### Backend

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Backend berjalan di `http://127.0.0.1:5000`.

> **Catatan:** File bobot model (`best_swin_model.pth`) tidak termasuk di repository karena ukuran filenya > 100MB. Letakkan file tersebut di `backend/model_weights/` sebelum menjalankan backend.

---

## Teknologi

**Frontend**
- React + TypeScript
- Vite
- Tailwind CSS
- React Router

**Backend**
- Flask
- PyTorch + timm
- SQLite (via SQLAlchemy)

**Model**
- Swin Transformer (fine-tuned)
- MobileNetV2 (baseline, tidak diimplementasikan)

---

## API Endpoints

| Method | Endpoint                        | Deskripsi                          |
|--------|----------------------------------|------------------------------------|
| GET    | `/api/health`                   | Health check                       |
| POST   | `/api/classify`                 | Klasifikasi citra                  |
| GET    | `/api/classifications`           | Riwayat klasifikasi                |
| GET    | `/api/classifications/<id>`     | Detail hasil klasifikasi            |
| DELETE | `/api/classifications/<id>`     | Hapus hasil klasifikasi            |

---

## Catatan Pengembangan

- Model dilatih dan dievaluasi pada penelitian terpisah. Repo ini merupakan implementasi model terbaik hasil penelitian.
- Swin Transformer dipilih setelah dibandingkan dengan MobileNetV2 berdasarkan metrik akurasi.
- Data klasifikasi disimpan di SQLite lokal (`cracknet.db`).
- Citra yang diunggah disimpan di `backend/uploads/`.
