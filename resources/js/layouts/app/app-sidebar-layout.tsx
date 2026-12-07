import { useEffect, useRef } from 'react';
import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { daftarFoto } from '@/components/foto-produk';
import type { AppLayoutProps } from '@/types';

// Latar video utuh (tidak dipotong), sisa ruang diisi versi buram dari video yang sama
function LatarVideo() {
    const tepiMemudar =
        'linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)';

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
        >
            <div className="sticky top-0 h-svh w-full overflow-hidden bg-[#F3E4DC]">
                <video
                    src="/video/login-bg.mp4"
                    poster="/video/login-bg-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="absolute inset-0 size-full scale-110 object-cover blur-2xl"
                />

                <div
                    className="absolute top-1/2 left-0 aspect-video w-full -translate-y-1/2"
                    style={{
                        WebkitMaskImage: tepiMemudar,
                        maskImage: tepiMemudar,
                    }}
                >
                    <video
                        src="/video/login-bg.mp4"
                        poster="/video/login-bg-poster.jpg"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        disablePictureInPicture
                        className="size-full object-cover"
                    />
                </div>

                <div className="absolute inset-0 bg-white/10" />
            </div>
        </div>
    );
}

// Memasang foto kecil di samping nama produk (atau nama kategori) pada semua tabel
function pasangFotoDiTabel(akar: HTMLElement) {
    akar.querySelectorAll('td').forEach((td) => {
        // Lewati sel yang sudah berisi elemen lain (misalnya yang sudah memakai FotoProduk)
        const anakLain = Array.from(td.children).filter(
            (c) => !c.hasAttribute('data-foto-otomatis'),
        );
        if (anakLain.length > 0) {
            return;
        }
        if (td.querySelector(':scope > img[data-foto-otomatis]')) {
            return;
        }

        const teks = Array.from(td.childNodes)
            .filter((n) => n.nodeType === Node.TEXT_NODE)
            .map((n) => n.textContent ?? '')
            .join('')
            .trim()
            .toLowerCase();
        const foto = teks ? daftarFoto[teks] : undefined;
        if (!foto) {
            return;
        }

        // Hanya kolom nama produk atau nama kategori
        const th = td
            .closest('table')
            ?.querySelectorAll('thead th')[td.cellIndex];
        const judul = (th?.textContent ?? '').trim().toLowerCase();
        const kolomProduk = judul.includes('produk') && !judul.includes('jumlah');
        const kolomKategori = judul === 'nama kategori';
        if (!kolomProduk && !kolomKategori) {
            return;
        }

        const img = document.createElement('img');
        img.src = foto.src;
        img.alt = '';
        img.loading = 'lazy';
        img.setAttribute('data-foto-otomatis', '');
        img.onerror = () => {
            img.style.display = 'none';
        };
        Object.assign(img.style, {
            display: 'inline-block',
            width: '36px',
            height: '36px',
            marginRight: '12px',
            verticalAlign: 'middle',
            objectFit: 'cover',
            objectPosition: foto.posisi ?? 'center',
            borderRadius: '8px',
            border: '1px solid #F1DADF',
        });
        td.prepend(img);
        td.style.whiteSpace = 'nowrap';
    });
}

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    const areaIsi = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const akar = areaIsi.current;
        if (!akar) {
            return;
        }

        pasangFotoDiTabel(akar);
        const pengamat = new MutationObserver(() => pasangFotoDiTabel(akar));
        pengamat.observe(akar, {
            childList: true,
            subtree: true,
            characterData: true,
        });

        return () => pengamat.disconnect();
    }, []);

    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent variant="sidebar" className="min-w-0 overflow-x-clip">
                <AppSidebarHeader breadcrumbs={breadcrumbs} />

                {/* Area isi halaman: video di belakang, isi halaman di depan */}
                <div
                    ref={areaIsi}
                    className="halaman-kaca relative flex min-h-0 flex-1 flex-col overflow-clip"
                >
                    <LatarVideo />
                    <div className="relative z-10 flex flex-1 flex-col">
                        {children}
                    </div>
                </div>
            </AppContent>
        </AppShell>
    );
}