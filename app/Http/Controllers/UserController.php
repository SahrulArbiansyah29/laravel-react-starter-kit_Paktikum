<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule; // 7.12 Wajib ditambahkan untuk mengabaikan ID saat validasi email unik
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * 5.4 Membuat Method Index (Read CRUD)
     */
    public function index(Request $request)
    {
        // 4.19 Menampilkan data user terbaru
        $query = User::query()->latest();

        // 5.10 Menambahkan Fitur Search (Berdasarkan Nama atau Email)
        if ($request->has('search') && $request->search != '') {
            $query->where(function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->search . '%')
                  ->orWhere('email', 'like', '%' . $request->search . '%');
            });
        }

        // 5.14 Pagination Laravel (Membatasi 5 data per halaman)
        $users = $query->paginate(5)->withQueryString();

        // 5.18 Struktur Props Final ke Inertia React
        return Inertia::render('User/index', [
            'users' => $users,
            'filters' => $request->only(['search']),
            'totalData' => User::count(), // 5.13 Menampilkan Total Data User
        ]);
    }

    /**
     * 6.3 Membuat Method Create
     */
    public function create()
    {
        return Inertia::render('User/Create');
    }

    /**
     * 6.14 Membuat Method Store
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email',
            'password' => 'required|string|min:8',
            'role' => 'required|string|in:admin,manager,user',
        ]);

        User::create($validated);

        return redirect()->route('users.index')->with('success', 'User baru berhasil ditambahkan!');
    }

    /**
     * 7.3 Membuat Method Edit
     */
    public function edit(User $user)
    {
        // PERBAIKAN: Diubah dari 'Users/Edit' menjadi 'User/Edit' agar sinkron dengan nama folder Anda
        return Inertia::render('User/Edit', [
            'user' => $user // 7.5 Melempar data user ke Props frontend
        ]);
    }

    /**
     * 7.11 Membuat Method Update (Modul 7)
     */
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            // 7.12 Menggunakan Rule::unique agar email milik user ini sendiri tidak dianggap duplikat saat disimpan
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'role' => 'required|string|in:admin,manager,user',
        ]);

        $user->update($validated);

        return redirect()->route('users.index')->with('success', 'Data user berhasil diperbarui!');
    }

    /**
     * 8.7 Membuat Method Destroy / Hapus (Modul 8)
     */
    public function destroy(User $user)
    {
        // 8.10 Proteksi Keamanan: Akun ber-role Admin tidak boleh dihapus
        if ($user->role === 'admin') {
            return redirect()->back()->with('error', 'Aksi Ditolak! Akun Admin tidak boleh dihapus.');
        }

        $user->delete();

        return redirect()->route('users.index')->with('success', 'User berhasil dihapus!');
    }
}