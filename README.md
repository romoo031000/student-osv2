# Student OS

Student OS adalah starter aplikasi produktivitas akademik full-stack dengan Next.js, Supabase, dan OpenAI. UI responsif mengikuti referensi screenshot Jadwal Kuliah & Tugas dengan tema Dark Premium.

## Fitur yang sudah disiapkan
- Dashboard ringkasan, jadwal hari ini, tugas prioritas, statistik visual.
- Navigasi halaman: Dashboard, Jadwal Kuliah, Kalender Akademik, Tugas & Deadline, Catatan Digital, Dokumen, Ujian, Focus Mode, AI Assistant, Statistik, Notifikasi, Pengaturan.
- Tambah tugas/jadwal/catatan melalui modal; checklist dan hapus tugas.
- Kalender bulanan dan penanda deadline.
- Catatan yang dapat diedit.
- Upload file ke Supabase Storage privat.
- Pomodoro timer 25/5/15 menit.
- AI chat melalui server API route (API key tidak diekspos ke browser).
- Login/daftar email-password jika Supabase dikonfigurasi.
- Backup dan restore JSON untuk jadwal, tugas, dan catatan.
- Mode demo lokal bila Supabase belum dikonfigurasi.

## Menjalankan secara lokal
1. Install Node.js 20 atau lebih baru.
2. Ekstrak project, lalu jalankan:
   ```bash
   npm install
   cp .env.example .env.local
   npm run dev
   ```
3. Buka http://localhost:3000.
4. Tanpa Supabase, aplikasi berjalan dalam mode demo lokal. Data demo berada di state browser dan tidak menjadi cloud backup.

## Mengaktifkan backend dan login pribadi
1. Buat project di https://supabase.com.
2. Salin Project URL dan anon/public key ke `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
   ```
3. Jalankan seluruh isi `supabase/schema.sql` di Supabase SQL Editor.
4. Pastikan Email provider aktif pada Authentication > Providers. Untuk produksi, aktifkan verifikasi email.
5. Restart server. Login/daftar akan aktif. RLS membatasi data berdasarkan `auth.uid()`.

## Mengaktifkan AI Assistant
Tambahkan ke `.env.local`:
```env
OPENAI_API_KEY=YOUR_SECRET_KEY
OPENAI_MODEL=gpt-4.1-mini
```
Restart server. Jangan pernah menaruh secret key di variabel `NEXT_PUBLIC_*` atau mengirimkannya ke browser.

## Catatan implementasi penting
- Starter ini menyediakan fondasi UI dan backend, bukan layanan hosting yang sudah dipublikasikan.
- Mode demo menyimpan data sementara di state aplikasi; gunakan Supabase untuk penyimpanan persisten dan sinkronisasi lintas perangkat.
- Pada implementasi lanjutan, buat halaman edit jadwal yang lebih lengkap (hari/jam/ruang), signed URL untuk download file privat, notifikasi terjadwal via Edge Functions/cron, dan sinkronisasi realtime via Supabase Realtime.
- Statistik sesi fokus perlu disimpan ke tabel `study_sessions` agar grafik menampilkan data aktual. Grafik saat ini diberi label ilustrasi.
- Tambahkan policy Storage sesuai SQL; jangan membuat bucket dokumen menjadi public.
- Lakukan pengujian build dan security review sebelum deployment produksi.

## Deploy
Deploy ke Vercel, masukkan environment variables yang sama pada Project Settings > Environment Variables, lalu deploy. Jalankan SQL Supabase terlebih dahulu.

## Penyimpanan permanen di Netlify

Data (tugas, jadwal, catatan, keuangan) disimpan ke **Netlify Blobs** lewat `app/api/data/route.ts`.

1. Di Netlify: Site configuration → Environment variables → tambahkan `APP_PASSCODE` (kode rahasia pilihanmu).
2. Deploy ulang. Saat pertama dibuka, aplikasi meminta kode akses, lalu menyimpan otomatis (lihat label "☁ Tersimpan" di pojok kiri bawah).
3. Jika login Supabase dipakai, data mengikuti Supabase dan Netlify Blobs tidak dipakai.

Catatan: ini satu workspace untuk satu orang. Jika dua perangkat mengedit bersamaan, perubahan terakhir yang menang.
Saat `npm run dev` di komputer, cloud tidak aktif dan data memakai localStorage.
