PEEK A BOOKS — VERSI PENGEMBANGAN

CARA MENJALANKAN
1. Ekstrak semua file dalam folder yang sama.
2. Buka index.html melalui browser (lebih baik gunakan Live Server di VS Code).
3. Navigasi Beranda, Profil, Koleksi, dan Mode Pustakawan sekarang memiliki halaman HTML masing-masing.

LOGIN DEMO
Username: pustakawan
Password: BukuAman2026!

Ganti kredensial di auth.js sebelum dibagikan.

FITUR
- Login satu akun pustakawan.
- Login berhasil mengarahkan ke "input identitas buku.html".
- Form buku menyimpan judul, ISBN, kategori, penulis, penerbit, tahun, halaman, sinopsis, dan sampul.
- Buku baru tampil di halaman koleksi dan tersimpan di localStorage browser.
- Sampul maksimal 2 MB untuk menjaga kapasitas penyimpanan.

CATATAN KEAMANAN & PENYIMPANAN
Ini implementasi prototipe front-end. Username/password di auth.js dapat dilihat melalui source browser, sehingga tidak aman untuk data/akses produksi. Untuk keamanan sungguhan, gunakan backend, password hashing, dan database. localStorage hanya tersedia di browser/perangkat yang sama; data tidak otomatis tersinkron ke perangkat lain.
\n\nPEMBARUAN NAVIGASI:\n- Menu "Pustakawan" menampilkan halaman profil berisi 20 kartu anggota tim.\n- Menu "Mode Pustakawan" berada terpisah dan digunakan untuk login serta menambahkan koleksi buku.\n- Nama/foto 20 anggota masih placeholder dan perlu diganti dengan data asli.\n\nPEMBARUAN DIREKTORI PUSTAKAWAN:\n- Kartu 20 anggota kini memakai grid responsif dan area foto rasio 4:3 (mobile 1:1).\n- Setiap kartu punya tombol Tambah/ganti foto; JPG/PNG/WEBP maksimal 2 MB.\n- Foto tersimpan di localStorage browser/perangkat yang digunakan.\n- Nama dan jabatan dapat diklik untuk diedit di tampilan, tetapi edit teks tidak disimpan permanen.\n
PEMBARUAN DIREKTORI PUSTAKAWAN (MANUAL):
- Foto anggota tidak memakai fitur unggah di halaman.
- Tambahkan file foto secara manual ke folder images dengan nama pustakawan-01.jpg sampai pustakawan-20.jpg.
- Jika nama file atau format berbeda, ubah atribut src pada tag img masing-masing di profile.html.
- Nama dan jabatan anggota diubah langsung pada teks HTML masing-masing kartu.
