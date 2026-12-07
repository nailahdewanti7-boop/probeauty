import { Package } from 'lucide-react';
import { useState } from 'react';

type InfoFoto = {
    src: string;
    posisi?: string; // bagian foto yang diperlihatkan, misalnya 'center 45%'
};

// Daftar foto produk. Kunci = nama produk dalam huruf kecil.
// Menambah foto baru: taruh file di public/images/produk, lalu tambah satu baris di sini.
export const daftarFoto: Record<string, InfoFoto> = {
    'sunscreen spf 50': { src: '/images/sunscreen.jpg' },
    'tabir surya': { src: '/images/sunscreen.jpg' },
    'face wash gentle': { src: '/images/facial-wash.jpg' },
    'serum vitamin c': { src: '/images/serum.jpg' },
    'pembersih wajah': { src: '/images/facial-wash.jpg' },
    serum: { src: '/images/serum.jpg' },
    toner: { src: '/video/sidebar-poster.jpg', posisi: 'center 45%' },
    pelembap: { src: '/images/moisturizer-cream.jpg' },
    'toner hydrating': {
        src: '/video/sidebar-poster.jpg',
        posisi: 'center 45%',
    },
    'moisturizer cream': {
        src: '/images/moisturizer-cream.jpg',
        posisi: 'center 60%',
    },
};

type Props = {
    nama?: string | null;
    ukuran?: string; // kelas ukuran Tailwind, bawaannya size-9 (36 px)
    className?: string;
};

export function FotoProduk({
    nama,
    ukuran = 'size-9',
    className = '',
}: Props) {
    const [gagal, setGagal] = useState(false);
    const foto = nama ? daftarFoto[nama.trim().toLowerCase()] : undefined;

    // Belum ada foto (atau file tidak ditemukan): tampilkan kotak mawar lembut
    if (!foto || gagal) {
        return (
            <div
                aria-hidden="true"
                className={`${ukuran} flex shrink-0 items-center justify-center rounded-lg border border-[#F1DADF] bg-gradient-to-br from-[#FDF3F5] to-[#F3D3DA] text-[#C96476] ${className}`}
            >
                <Package className="size-1/2" />
            </div>
        );
    }

    return (
        <img
            src={foto.src}
            alt={nama ?? 'Foto produk'}
            loading="lazy"
            onError={() => setGagal(true)}
            style={{ objectPosition: foto.posisi }}
            className={`${ukuran} shrink-0 rounded-lg border border-[#F1DADF] object-cover shadow-sm ${className}`}
        />
    );
}