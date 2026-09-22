<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // 1. Demandes de Devis (Quotes)
        Schema::create('quote_requests', function (Blueprint $table) {
            $table->id();
            $table->string('reference')->unique();
            $table->string('service_type'); // Evenementiel, Communication, Production audiovisuelle, Motion Design, Shooting, Autre
            $table->string('client_name');
            $table->string('company')->nullable();
            $table->string('email');
            $table->string('phone');
            $table->string('event_date')->nullable();
            $table->string('budget_range')->nullable();
            $table->text('description');
            $table->string('status')->default('NOUVELLE'); // NOUVELLE, EN_ETUDE, CONTACTEE, ACCEPTEE, REFUSEE, TERMINEE
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });

        // 2. Messages de contact
        Schema::create('contact_messages', function (Blueprint $table) {
            $table->id();
            $table->string('full_name');
            $table->string('company')->nullable();
            $table->string('email');
            $table->string('phone')->nullable();
            $table->string('subject');
            $table->text('message');
            $table->boolean('is_read')->default(false);
            $table->timestamps();
        });

        // 3. Projets & Réalisations
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('client');
            $table->string('year');
            $table->string('category');
            $table->text('description');
            $table->string('cover_image')->nullable();
            $table->string('video_url')->nullable();
            $table->json('gallery')->nullable();
            $table->json('services_performed')->nullable();
            $table->boolean('is_featured')->default(false);
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        // 4. Services
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('category_name');
            $table->string('tagline')->nullable();
            $table->text('description');
            $table->string('icon')->default('sparkles');
            $table->string('cover_image')->nullable();
            $table->json('deliverables')->nullable();
            $table->integer('order')->default(0);
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        // 5. Équipe
        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('role');
            $table->text('bio')->nullable();
            $table->string('photo')->nullable();
            $table->string('expertise')->nullable();
            $table->integer('order')->default(0);
            $table->timestamps();
        });

        // 6. Clients & Partenaires
        Schema::create('partners', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('logo_url');
            $table->string('website')->nullable();
            $table->integer('order')->default(0);
            $table->timestamps();
        });

        // 7. Actualités & Annonces
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('category')->default('Actualités');
            $table->text('excerpt')->nullable();
            $table->longText('content');
            $table->string('cover_image')->nullable();
            $table->string('author')->default('Équipe FBCOM');
            $table->string('status')->default('published'); // published, draft
            $table->string('meta_title')->nullable();
            $table->text('meta_description')->nullable();
            $table->timestamps();
        });

        // 8. Paramètres du site
        Schema::create('site_settings', function (Blueprint $table) {
            $table->id();
            $table->string('key')->unique();
            $table->text('value')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('site_settings');
        Schema::dropIfExists('posts');
        Schema::dropIfExists('partners');
        Schema::dropIfExists('team_members');
        Schema::dropIfExists('services');
        Schema::dropIfExists('projects');
        Schema::dropIfExists('contact_messages');
        Schema::dropIfExists('quote_requests');
    }
};
