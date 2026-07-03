import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import React from 'react';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

interface Props {
    user: User;
}

export default function Edit({ user }: Props) {
    // 7.6 Menggunakan useForm dengan nilai awal dari data user yang dipilih
    const { data, setData, put, errors, processing } = useForm({
        name: user.name,
        email: user.email,
        role: user.role,
    });

    // 7.10 Fungsi untuk submit data update menggunakan method PUT
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(route('users.update', user.id));
    };

    return (
        <AppLayout>
            <Head title="Edit User" />

            <div className="mx-auto max-w-2xl space-y-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Kelola Pengguna</h1>
                    <p className="text-muted-foreground text-sm">Ubah data informasi pengguna melalui formulir di bawah ini.</p>
                </div>

                {/* Card Container manual agar rapi */}
                <div className="rounded-lg border bg-white shadow-sm">
                    <div className="flex flex-col space-y-1.5 border-b p-6">
                        <h3 className="text-lg font-semibold tracking-tight">Form Edit User</h3>
                        <p className="text-muted-foreground text-sm">
                            Mengubah akun untuk: <span className="font-semibold text-black">{user.name}</span>
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="space-y-4 p-6">
                            {/* 7.7 Form Nama */}
                            <div className="space-y-2">
                                <Label htmlFor="name">Nama Lengkap</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Masukkan nama lengkap..."
                                />
                                {errors.name && <p className="text-sm font-medium text-red-500">{errors.name}</p>}
                            </div>

                            {/* 7.8 Form Email */}
                            <div className="space-y-2">
                                <Label htmlFor="email">Alamat Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    placeholder="contoh@domain.com"
                                />
                                {errors.email && <p className="text-sm font-medium text-red-500">{errors.email}</p>}
                            </div>

                            {/* 7.9 Form Role */}
                            <div className="space-y-2">
                                <Label htmlFor="role">Role / Hak Akses</Label>
                                <select
                                    id="role"
                                    className="border-input focus-visible:ring-ring flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:ring-1 focus-visible:outline-none"
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                >
                                    <option value="user">User Biasa</option>
                                    <option value="manager">Manager</option>
                                    <option value="admin">Admin</option>
                                </select>
                                {errors.role && <p className="text-sm font-medium text-red-500">{errors.role}</p>}
                            </div>
                        </div>

                        {/* Footer Form */}
                        <div className="flex justify-end space-x-2 rounded-b-lg border-t bg-gray-50/50 px-6 py-4">
                            <Link href={route('users.index')}>
                                <Button variant="outline" type="button">
                                    Kembali
                                </Button>
                            </Link>
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Memperbarui...' : 'Simpan Perubahan'}
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
