import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';
// 5.8 Menggunakan Komponen UI dari shadcn
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

interface LinkItem {
    url: string | null;
    label: string;
    active: boolean;
}

// 5.18 Struktur Props Final
interface Props {
    users: {
        data: User[];
        links: LinkItem[];
        current_page: number;
        last_page: number;
    };
    filters: {
        search?: string;
    };
    totalData: number;
}

export default function Index({ users, filters, totalData }: Props) {
    // 5.11 Membuat State Input Search
    const [search, setSearch] = useState(filters.search || '');

    // 5.12 Menghubungkan Search ke URL secara otomatis dengan jeda waktu (Debounce Effect)
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            router.get(route('users.index'), { search: search }, { preserveState: true, replace: true });
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    // 8.6 Fungsi Hapus User dengan Konfirmasi Dialog JavaScript
    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus pengguna ini?')) {
            router.delete(route('users.destroy', id), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AppLayout>
            <Head title="Kelola User" />

            <div className="mx-auto max-w-7xl space-y-6 p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Daftar Pengguna</h1>
                        {/* 5.13 Menampilkan Total Data */}
                        <p className="text-muted-foreground text-sm">
                            Total data ditemukan: <span className="font-semibold text-black">{totalData}</span> user.
                        </p>
                    </div>
                    <div>
                        {/* 6.2 Menambahkan Tombol Tambah User */}
                        <Link href={route('users.create')}>
                            <Button>+ Tambah User</Button>
                        </Link>
                    </div>
                </div>

                <div className="flex items-center justify-between gap-4">
                    {/* 5.11 Membuat Input Search */}
                    <Input
                        placeholder="Cari berdasarkan nama atau email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="max-w-sm"
                    />
                </div>

                {/* 5.9 Membuat Table User */}
                <div className="rounded-md border bg-white shadow-sm">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nama</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead className="text-right">Aksi</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.data.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-muted-foreground py-8 text-center">
                                        Tidak ada data user yang cocok dengan pencarian.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                users.data.map((user) => (
                                    <TableRow key={user.id}>
                                        <TableCell className="font-medium">{user.name}</TableCell>
                                        <TableCell>{user.email}</TableCell>
                                        <TableCell>
                                            {/* 5.17 Menampilkan Badge Role */}
                                            <Badge
                                                variant={user.role === 'admin' ? 'destructive' : user.role === 'manager' ? 'default' : 'secondary'}
                                            >
                                                {user.role}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="space-x-2 text-right">
                                            {/* Tombol Edit */}
                                            <Link href={route('users.edit', user.id)}>
                                                <Button variant="outline" size="sm">
                                                    Edit
                                                </Button>
                                            </Link>

                                            {/* 8.12 Proteksi: Sembunyikan tombol hapus jika role-nya admin utama */}
                                            {user.role !== 'admin' ? (
                                                <Button variant="destructive" size="sm" onClick={() => handleDelete(user.id)}>
                                                    Hapus
                                                </Button>
                                            ) : (
                                                <span className="text-muted-foreground px-2 text-xs italic">Protected</span>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* 5.15 & 5.16 Pagination dan Nomor Halaman */}
                <div className="mt-4 flex items-center justify-between">
                    {/* 5.16 Menampilkan Nomor Halaman saat ini */}
                    <div className="text-muted-foreground text-sm">
                        Halaman <span className="font-semibold text-black">{users.current_page}</span> dari{' '}
                        <span className="font-semibold text-black">{users.last_page}</span>
                    </div>
                    {/* 5.15 Membuat Tombol Pagination */}
                    <div className="flex items-center space-x-1">
                        {users.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                className={`rounded-md border px-3 py-1.5 text-sm transition-all ${
                                    link.active ? 'border-black bg-black font-medium text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
                                } ${!link.url && 'pointer-events-none opacity-40'}`}
                                preserveState
                            />
                        ))}
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
