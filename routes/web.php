<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::inertia('/', 'home/index')->name('home');
Route::inertia('/shop', 'home/shop/index')->name('shop');
Route::get('/shop/{slug}', fn (string $slug) => Inertia::render('home/shop/show', [
    'slug' => $slug,
]))->name('shop.show');
Route::inertia('/cart', 'home/cart/index')->name('cart');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__ . '/settings.php';
