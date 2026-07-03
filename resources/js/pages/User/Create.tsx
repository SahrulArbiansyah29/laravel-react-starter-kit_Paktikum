import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import React from 'react';
// 6.5 & 6.18 Import Komponen shadcn/ui
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Create() {
    // 6.7 Membuat State Form Menggunakan useForm dari Inertia.js
    const { data, setData, post, errors, processing } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'user', // Default role awal
    });

    // 6.13 Membuat Fungsi Submit Form
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mengirimkan data via POST ke route users.store
        post(route('users.store'));
    };

    return (
        <AppLayout>
            <Head title="Tambah User" />

            <div className="mx-auto max-w-2xl space-y-6 p-6">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Kelola Pengguna</h1>
                    <p className="text-muted-foreground text-sm">Silakan isi formulir di bawah ini untuk mendaftarkan akun baru.</p>
                </div>

                {/* 6.18 Membuat Layout Card */}
                <Card className="border bg-white shadow-sm">
                    <CardHeader>
                        <CardTitle>Form Tambah User</CardTitle>
                        <CardDescription>Pastikan data email yang diinput belum terdaftar.</CardDescription>
                    </CardHeader>

                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-4">
                            {/* 6.8 Membuat Form Nama */}
                            <div className="space-y-1">
                                <Label htmlFor="name">Nama Lengkap</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    placeholder="Masukkan nama lengkap..."
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                />
                                {errors.name && <p className="text-sm font-medium text-red-500">{errors.name}</p>}
                            </div>

                            {/* 6.9 Membuat Form Email */}
                            <div className="space-y-1">
                                <Label htmlFor="email">Alamat Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="contoh@domain.com"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                {errors.email && <p className="text-sm font-medium text-red-500">{errors.email}</p>}
                            </div>

                            {/* 6.10 Membuat Form Password */}
                            <div className="space-y-1">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Minimal 8 karakter..."
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                />
                                {errors.password && <p className="text-sm font-medium text-red-500">{errors.password}</p>}
                            </div>

                            {/* 6.11 Membuat Form Role */}
                            <div className="space-y-1">
                                <Label htmlFor="role">Role / Hak Akses</Label>
                                <select
                                    id="role"
                                    className="border-input placeholder:text-muted-foreground focus-visible:ring-ring flex h-9 w-full rounded-md border bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-1 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                    value={data.role}
                                    onChange={(e) => setData('role', e.target.value)}
                                >
                                    <option value="user">User Biasa</option>
                                    <option value="manager">Manager</option>
                                    <option value="admin">Admin</option>
                                </select>
                                {errors.role && <p className="text-sm font-medium text-red-500">{errors.role}</p>}
                            </div>
                        </CardContent>

                        <CardFooter className="flex justify-end space-x-2 rounded-b-lg border-t bg-gray-50/50 px-6 py-4">
                            {/* Tombol Batal / Kembali */}
                            <Link href={route('users.index')}>
                                <Button variant="outline" type="button">
                                    Batal
                                </Button>
                            </Link>
                            {/* 6.12 Membuat Tombol Simpan */}
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Menyimpan...' : 'Simpan User'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
