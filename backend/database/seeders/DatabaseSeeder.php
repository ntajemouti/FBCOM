<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Super Admin FBCOM
        User::firstOrCreate(
            ['email' => 'admin@fbcom.ma'],
            [
                'name' => 'Direction FBCOM',
                'password' => bcrypt('AdminFBCOM2026!'),
            ]
        );

        // 2. Services FBCOM
        $services = [
            [
                'title' => 'Événementiel',
                'slug' => 'evenementiel',
                'category_name' => 'Événementiel',
                'tagline' => 'Conception, organisation et accompagnement d’événements d’envergure.',
                'description' => 'De la réflexion stratégique à l’exécution scénographique, FBCOM imagine et orchestre des événements sur mesure qui marquent les esprits : congrès, lancements de produits, soirées de gala, salons et séminaires.',
                'icon' => 'calendar-star',
                'cover_image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Conception & Scénographie',
                    'Coordination générale & Logistique',
                    'Captation événementielle multi-caméras',
                    'Sonorisation, Lumière & Affichage dynamique LED',
                    'Animation & Production de contenus live'
                ],
                'order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Communication',
                'slug' => 'communication',
                'category_name' => 'Communication',
                'tagline' => 'Stratégies et dispositifs pour valoriser l’image et l’impact des marques.',
                'description' => 'Nous accompagnons les institutions et entreprises dans la création de campagnes percutantes, le développement de leur identité de marque et leur rayonnement digital multi-canal.',
                'icon' => 'megaphone',
                'cover_image' => 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Communication institutionnelle & corporate',
                    'Branding & Identité visuelle',
                    'Stratégie digitale & Social Media Management',
                    'Création de supports print & digitaux',
                    'Relations presse & Relations publiques'
                ],
                'order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Production Audiovisuelle',
                'slug' => 'production-audiovisuelle',
                'category_name' => 'Audiovisuel',
                'tagline' => 'Dans un monde où l’image est reine, nous créons des émotions cinématiques.',
                'description' => 'FBCOM dispose d’une expertise audiovisuelle de pointe : réalisation de films d’entreprise, spots publicitaires, documentaires, interviews et photographies haute résolution pour raconter votre histoire avec puissance.',
                'icon' => 'video',
                'cover_image' => 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Film corporate & institutionnel',
                    'Spots publicitaires & brand content',
                    'Interviews, reportages & témoignages clients',
                    'Captations d’événements en direct (Livestream 4K)',
                    'Shooting photographique professionnel'
                ],
                'order' => 3,
                'is_active' => true,
            ],
            [
                'title' => 'Motion Design & 3D',
                'slug' => 'motion-design',
                'category_name' => 'Création Digitale',
                'tagline' => 'L’animation graphique au service de la clarté et de l’élégance.',
                'description' => 'Transformez des concepts complexes en animations visuelles fluides et captivantes. Nos motion designers conçoivent des identités animées, des vidéos explicatives et des habillages audiovisuels modernes.',
                'icon' => 'sparkles',
                'cover_image' => 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Animations 2D & 3D sur-mesure',
                    'Vidéos explicatives & infographies animées',
                    'Habillage visuel pour programmes et écrans LED',
                    'Logos animés & Titrages cinématiques',
                    'Formats adaptés aux réseaux sociaux (Reels, TikTok, Shorts)'
                ],
                'order' => 4,
                'is_active' => true,
            ],
        ];

        foreach ($services as $service) {
            \App\Models\Service::updateOrCreate(['slug' => $service['slug']], $service);
        }

        // 3. Réalisations / Projets FBCOM
        $projects = [
            [
                'title' => 'Sommet International de l’Innovation',
                'slug' => 'sommet-international-innovation',
                'client' => 'Ministère & Partenaires Institutionnels',
                'year' => '2025',
                'category' => 'Événementiel',
                'description' => 'Organisation globale, régie technique et scénographie immersive pour un sommet de 1 200 participants avec diffusion en direct et vidéo d’ouverture cinématique.',
                'cover_image' => 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format&fit=crop',
                'video_url' => 'https://vimeo.com/1089941484',
                'gallery' => [
                    'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Scénographie', 'Captation 4K', 'Régie Direct', 'Éclairage'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Campagne Nationale de Marque',
                'slug' => 'campagne-nationale-marque',
                'client' => 'Groupe Industriel Leader',
                'year' => '2025',
                'category' => 'Production Audiovisuelle',
                'description' => 'Production d’un film institutionnel émotionnel et d’une série de 4 capsules vidéo pour le déploiement sur les plateformes digitales et les chaînes de télévision.',
                'cover_image' => 'https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=1200&auto=format&fit=crop',
                'video_url' => 'https://player.vimeo.com/video/1153954088',
                'gallery' => [
                    'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Film Corporate', 'Prises de vue drone', 'Sound Design'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Identité & Habillage Motion Design',
                'slug' => 'habillage-motion-design-fintech',
                'client' => 'Fintech Innovante',
                'year' => '2026',
                'category' => 'Motion Design',
                'description' => 'Création complète du design system en mouvement, modélisations 3D et vidéos de démonstration produit pour les investisseurs et utilisateurs finaux.',
                'cover_image' => 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
                'video_url' => null,
                'gallery' => [
                    'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Animation 3D', 'Infographie dynamique', 'UI Animation'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Gala Annuel & Célébration des 20 Ans',
                'slug' => 'gala-annuel-celebration',
                'client' => 'Fondation d’Entreprise',
                'year' => '2025',
                'category' => 'Événementiel',
                'description' => 'Scénographie d’exception, mapping vidéo architectural, accueil de personnalités et couverture photo/vidéo en temps réel pour diffusion presse.',
                'cover_image' => 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1200&auto=format&fit=crop',
                'video_url' => null,
                'gallery' => [
                    'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Scénographie', 'Mapping Vidéo', 'Soirée de Gala'],
                'is_featured' => false,
                'is_published' => true,
            ],
        ];

        foreach ($projects as $project) {
            \App\Models\Project::updateOrCreate(['slug' => $project['slug']], $project);
        }

        // 4. Partenaires / Clients
        $partners = [
            ['name' => 'Ministère de la Justice', 'logo_url' => '/partners/justice.png', 'website' => 'https://www.justice.gov.ma', 'order' => 1],
            ['name' => 'AMDIE Maroc', 'logo_url' => '/partners/amdie.svg', 'website' => 'https://www.amdie.gov.ma', 'order' => 2],
            ['name' => 'Ministère de la Solidarité & Famille', 'logo_url' => '/partners/solidarite.svg', 'website' => 'https://social.gov.ma', 'order' => 3],
            ['name' => 'Entraide Nationale', 'logo_url' => '/partners/entraide.svg', 'website' => 'http://www.entraide.org.ma', 'order' => 4],
            ['name' => 'Inwi Telecom', 'logo_url' => '/partners/inwi.svg', 'website' => 'https://inwi.ma', 'order' => 5],
            ['name' => 'Attijariwafa bank', 'logo_url' => '/partners/attijari.svg', 'website' => 'https://www.attijariwafabank.com', 'order' => 6],
            ['name' => 'CIH Bank', 'logo_url' => '/partners/cih.svg', 'website' => 'https://www.cihbank.ma', 'order' => 7],
            ['name' => 'Groupe OCP', 'logo_url' => '/partners/ocp.svg', 'website' => 'https://www.ocpgroup.ma', 'order' => 8],
            ['name' => 'Royal Air Maroc', 'logo_url' => '/partners/ram.svg', 'website' => 'https://www.royalairmaroc.com', 'order' => 9],
            ['name' => 'Groupe Marjane', 'logo_url' => '/partners/marjane.svg', 'website' => 'https://www.marjane.ma', 'order' => 10],
        ];

        \App\Models\Partner::truncate();
        foreach ($partners as $partner) {
            \App\Models\Partner::create($partner);
        }

        // 5. Exemples de Demandes de Devis (pour le dashboard)
        $quotes = [
            [
                'reference' => 'DEV-2026-001',
                'service_type' => 'Événementiel',
                'client_name' => 'Karim Berrada',
                'company' => 'Atlas Technologies',
                'email' => 'k.berrada@atlastech.ma',
                'phone' => '+212 6 61 23 45 67',
                'event_date' => '2026-11-20',
                'budget_range' => '50 000 DH - 100 000 DH',
                'description' => 'Organisation de notre séminaire annuel d’entreprise pour 180 collaborateurs avec régie son/lumière, captation et cocktail.',
                'status' => 'NOUVELLE',
                'admin_notes' => 'À contacter pour planifier une visite technique du lieu.',
            ],
            [
                'reference' => 'DEV-2026-002',
                'service_type' => 'Production audiovisuelle',
                'client_name' => 'Sophia Alami',
                'company' => 'Maroc Énergie Verte',
                'email' => 's.alami@marocenergie.ma',
                'phone' => '+212 6 62 98 76 54',
                'event_date' => '2026-10-15',
                'budget_range' => '100 000 DH - 250 000 DH',
                'description' => 'Tournage d’un film corporate valorisant nos installations solaires avec prises de vues par drone et animation de données en motion design.',
                'status' => 'EN_ETUDE',
                'admin_notes' => 'Scénario initial envoyé au client par email.',
            ],
            [
                'reference' => 'DEV-2026-003',
                'service_type' => 'Communication',
                'client_name' => 'Mehdi Benjelloun',
                'company' => 'Groupe Immobilier Al Manar',
                'email' => 'm.benjelloun@almanar.ma',
                'phone' => '+212 5 22 44 55 66',
                'event_date' => '2026-12-01',
                'budget_range' => 'Plus de 250 000 DH',
                'description' => 'Stratégie de lancement et campagne de communication pour notre nouveau complexe résidentiel à Casablanca.',
                'status' => 'CONTACTEE',
                'admin_notes' => 'Réunion programmée mardi prochain à 10h.',
            ]
        ];

        foreach ($quotes as $quote) {
            \App\Models\QuoteRequest::updateOrCreate(['reference' => $quote['reference']], $quote);
        }

        // 6. Messages de contact de test
        $messages = [
            [
                'full_name' => 'Yasmine Bennani',
                'company' => 'Chambre de Commerce',
                'email' => 'yasmine.b@cc.ma',
                'phone' => '+212 6 70 11 22 33',
                'subject' => 'Demande de rendez-vous partenariat',
                'message' => 'Bonjour l’équipe FBCOM, nous souhaiterions organiser une rencontre pour discuter d’un partenariat dans le cadre de nos prochains événements annuels.',
                'is_read' => false,
            ],
            [
                'full_name' => 'Tariq Mansouri',
                'company' => 'Studio M',
                'email' => 'tariq@studiom.ma',
                'phone' => '+212 6 64 33 22 11',
                'subject' => 'Collaboration audiovisuelle',
                'message' => 'Félicitations pour vos dernières réalisations vidéo. Êtes-vous ouverts à une collaboration sur des productions cinématographiques ?',
                'is_read' => true,
            ]
        ];

        foreach ($messages as $msg) {
            \App\Models\ContactMessage::create($msg);
        }

        // 7. Paramètres du site
        $settings = [
            'site_name' => 'FBCOM SARL AU',
            'tagline' => 'Donner du sens. Créer de l’impact.',
            'phone' => '+212 5 22 00 00 00',
            'email' => 'contact@fbcom.ma',
            'address' => 'Casablanca, Maroc',
            'facebook' => 'https://facebook.com/fbcom',
            'instagram' => 'https://instagram.com/fbcom.ma',
            'linkedin' => 'https://linkedin.com/company/fbcom',
            'youtube' => 'https://youtube.com/@fbcom',
        ];

        foreach ($settings as $k => $v) {
            \App\Models\SiteSetting::updateOrCreate(['key' => $k], ['value' => $v]);
        }
    }
}
