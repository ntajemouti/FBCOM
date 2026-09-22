<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\PartnerController;
use App\Http\Controllers\Api\PostController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\QuoteController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\SiteSettingController;
use Illuminate\Support\Facades\Route;

// --- ROUTES PUBLIQUES (FRONT-OFFICE) ---
Route::post('/auth/login', [AuthController::class, 'login']);

Route::post('/quotes', [QuoteController::class, 'store']);
Route::post('/contact', [ContactController::class, 'store']);

Route::get('/services', [ServiceController::class, 'index']);
Route::get('/services/{slug}', [ServiceController::class, 'show']);

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{slug}', [ProjectController::class, 'show']);

Route::get('/partners', [PartnerController::class, 'index']);
Route::get('/posts', [PostController::class, 'index']);
Route::get('/settings', [SiteSettingController::class, 'index']);

// --- ROUTES PROTÉGÉES (SANCTUM - ADMIN DASHBOARD) ---
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Dashboard & Stats
    Route::get('/admin/stats', [DashboardController::class, 'stats']);

    // Paramètres Globaux du Site (Settings)
    Route::post('/admin/settings', [SiteSettingController::class, 'update']);

    // Gestion des Devis
    Route::get('/admin/quotes', [QuoteController::class, 'index']);
    Route::get('/admin/quotes/{id}', [QuoteController::class, 'show']);
    Route::patch('/admin/quotes/{id}/status', [QuoteController::class, 'updateStatus']);
    Route::delete('/admin/quotes/{id}', [QuoteController::class, 'destroy']);

    // Messages de contact
    Route::get('/admin/messages', [ContactController::class, 'index']);
    Route::patch('/admin/messages/{id}/read', [ContactController::class, 'markAsRead']);
    Route::delete('/admin/messages/{id}', [ContactController::class, 'destroy']);

    // Projets / Réalisations
    Route::post('/admin/projects', [ProjectController::class, 'store']);
    Route::put('/admin/projects/{id}', [ProjectController::class, 'update']);
    Route::delete('/admin/projects/{id}', [ProjectController::class, 'destroy']);

    // Services
    Route::post('/admin/services', [ServiceController::class, 'store']);
    Route::put('/admin/services/{id}', [ServiceController::class, 'update']);
    Route::delete('/admin/services/{id}', [ServiceController::class, 'destroy']);

    // Partenaires
    Route::post('/admin/partners', [PartnerController::class, 'store']);
    Route::delete('/admin/partners/{id}', [PartnerController::class, 'destroy']);

    // Annonces / Posts
    Route::post('/admin/posts', [PostController::class, 'store']);
    Route::put('/admin/posts/{id}', [PostController::class, 'update']);
    Route::delete('/admin/posts/{id}', [PostController::class, 'destroy']);
});
