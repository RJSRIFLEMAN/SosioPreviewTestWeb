
---

## Preview (Production-like)
```
npm run preview
```
Ini akan menjalankan build produksi dan start server pada port 3000.

## Troubleshooting umum
- **Icon error (lucide-react)**: pastikan import sesuai nama ikon, mis. `import { Link as LinkIcon } from "lucide-react"`.
- **Kelas `prose` tidak bekerja**: pastikan plugin typografi terpasang (`@tailwindcss/typography`) dan sudah di `tailwind.config.ts`.
- **CSS tidak ter-load**: pastikan `app/layout.tsx` mengimpor `./globals.css`.
- **Galeri tidak bergerak**: komponen bergantung pada `requestAnimationFrame`; pastikan tidak memblokir thread (hindari heavy work di client).
- **Path alias `@/` tidak resolve**: Next.js membaca `tsconfig.json` (`baseUrl` & `paths`). Jika IDE merah tapi build jalan, itu hanya warning editor.
