
import { Link, usePage } from '@inertiajs/react';
import {
    BookOpen,
    FileText,
    FolderGit2,
    History,
    LayoutGrid,
    Package,
    PackageMinus,
    PackagePlus,
    Tags,
} from 'lucide-react';
import { useState } from 'react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

// Menu untuk Admin dan Pemilik
const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Produk',
        href: '/produk',
        icon: Package,
    },
    {
        title: 'Riwayat Stok',
        href: '/riwayat-stok',
        icon: History,
    },
    {
        title: 'Laporan Persediaan',
        href: '/laporan-persediaan',
        icon: FileText,
    },
];

// Menu yang hanya muncul untuk Admin
const adminNavItems: NavItem[] = [
    {
        title: 'Kategori Produk',
        href: '/admin/kategori',
        icon: Tags,
    },
    {
        title: 'Penerimaan Produk',
        href: '/admin/penerimaan',
        icon: PackagePlus,
    },
    {
        title: 'Pengeluaran Produk',
        href: '/admin/pengeluaran',
        icon: PackageMinus,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

// Video produk sebagai latar penuh sidebar
function LatarVideoSidebar() {
    const [videoGagal, setVideoGagal] = useState(false);

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-xl group-data-[collapsible=icon]:hidden"
        >
            {/* Gambar cadangan, tampil sebelum video mulai atau jika video gagal */}
            <img
                src="/video/sidebar-poster.jpg"
                alt=""
                className="absolute inset-0 size-full object-cover"
            />

            {!videoGagal && (
                <video
                    src="/video/sidebar-video.mp4"
                    poster="/video/sidebar-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    onError={() => setVideoGagal(true)}
                    className="absolute inset-0 size-full object-cover"
                />
            )}

            {/* Lapisan putih lembut agar tulisan menu tetap terbaca */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        'linear-gradient(to bottom, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.70) 42%, rgba(255,255,255,0.12) 62%, rgba(255,255,255,0.35) 100%)',
                }}
            />
        </div>
    );
}

export function AppSidebar() {
    const { auth } = usePage<{ auth: { user: { role?: string } } }>().props;

    const items =
        auth.user?.role === 'admin'
            ? [...mainNavItems, ...adminNavItems]
            : mainNavItems;

    return (
        <Sidebar collapsible="icon" variant="inset">
            <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl">
                <LatarVideoSidebar />

                <SidebarHeader className="relative z-10">
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton size="lg" asChild>
                                <Link href={dashboard()} prefetch>
                                    <AppLogo />
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarHeader>

                <SidebarContent className="relative z-10">
                    <NavMain items={items} />
                    
                </SidebarContent>

                <SidebarFooter className="relative z-10">
                    <NavFooter items={footerNavItems} className="mt-auto" />
                    <NavUser />
                </SidebarFooter>
            </div>
        </Sidebar>
    );
}
