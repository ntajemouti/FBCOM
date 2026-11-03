<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Service;
use App\Models\Project;
use App\Models\Partner;
use App\Models\QuoteRequest;
use App\Models\ContactMessage;
use App\Models\SiteSetting;
use App\Models\TeamMember;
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
        // 1. Super Admin FBCOM (Direction Générale Boufala Faiza)
        User::updateOrCreate(
            ['email' => 'admin@fbcom.ma'],
            [
                'name' => 'Boufala Faiza (Direction Générale)',
                'password' => bcrypt('AdminFBCOM2026!'),
            ]
        );

        // 2. Équipe Exécutive (Leadership Boufala Faiza)
        TeamMember::updateOrCreate(
            ['name' => 'Boufala Faiza'],
            [
                'role' => 'Direction Générale',
                'bio' => 'Assure la définition des orientations stratégiques de l’agence, la supervision globale des activités et le suivi des engagements contractuels. Veille à la cohérence des projets, au respect des standards de qualité et à la satisfaction des clients.',
                'photo' => '/logo-fbcom.png',
                'expertise' => 'Direction Stratégique, Management & Gouvernance Institutionnelle',
                'order' => 1,
            ]
        );

        // 3. 5 Services Officiels FBCOM (R3)
        $services = [
            [
                'title' => 'Événementiel & Organisation de Manifestations',
                'slug' => 'evenementiel-organisation-manifestations',
                'category_name' => 'Événementiel',
                'tagline' => 'Conception, planification, logistique et régie générale d’envergure',
                'description' => 'FBCOM conçoit, organise et coordonne des événements institutionnels, corporate et promotionnels, de la phase de réflexion à la mise en œuvre opérationnelle. Nos prestations couvrent l’ensemble du processus : conception du concept, planification, coordination des intervenants, gestion logistique et suivi sur site.',
                'icon' => 'calendar-star',
                'cover_image' => 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Conception de concepts événementiels sur mesure',
                    'Planification rigoureuse et rétroplanning opérationnel',
                    'Coordination des intervenants et gestion protocolaire',
                    'Régie technique globale, son, lumière et diffusion sur site'
                ],
                'order' => 1,
                'is_active' => true,
            ],
            [
                'title' => 'Aménagement et équipement de stands & espaces événementiels',
                'slug' => 'amenagement-equipement-stands-espaces',
                'category_name' => 'Stands & Espaces',
                'tagline' => 'Scénographie 3D, habillage visuel et installation clé en main',
                'description' => 'FBCOM propose des solutions complètes d’aménagement et d’équipement de stands et d’espaces événementiels pour salons, forums, expositions et manifestations professionnelles. Cette prestation englobe la conception graphique et scénographique, l’habillage visuel, l’équipement technique, l’installation sur site et la coordination logistique.',
                'icon' => 'layers',
                'cover_image' => 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Scénographie et modélisation 3D d’espaces et stands',
                    'Habillage visuel grand format, roll-ups et enseignes',
                    'Équipement technique, mobilier haut de gamme et écrans LED',
                    'Montage, démontage et coordination logistique sur site'
                ],
                'order' => 2,
                'is_active' => true,
            ],
            [
                'title' => 'Communication institutionnelle & digitale',
                'slug' => 'communication-institutionnelle-digitale',
                'category_name' => 'Communication',
                'tagline' => 'Stratégie de marque, relations presse et campagnes d’impact',
                'description' => 'Nous accompagnons les institutions et les marques dans l’élaboration et le déploiement de stratégies de communication adaptées à leurs objectifs. FBCOM propose des solutions sur mesure en communication institutionnelle, relations presse, communication digitale, gestion de l’image et diffusion de messages à forte portée.',
                'icon' => 'megaphone',
                'cover_image' => 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Élaboration de stratégies de communication globale et institutionnelle',
                    'Relations presse, organisation de conférences et médiatisation',
                    'Communication digitale, stratégie réseaux sociaux et community management',
                    'Gestion d’image de marque et diffusion de campagnes de sensibilisation'
                ],
                'order' => 3,
                'is_active' => true,
            ],
            [
                'title' => 'Production audiovisuelle, 3D & motion design',
                'slug' => 'production-audiovisuelle-3d-motion-design',
                'category_name' => 'Audiovisuel & 3D',
                'tagline' => 'Films corporate, spots TV, émissions et animations motion 3D',
                'description' => 'FBCOM assure la conception et la production de contenus audiovisuels professionnels destinés à l’information, à la sensibilisation et à la promotion. Nos prestations incluent la production vidéo, les émissions, les capsules animées, le motion design et la 3D, avec une attention particulière portée à la qualité visuelle et à la narration.',
                'icon' => 'video',
                'cover_image' => 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Films institutionnels et promotionnels en qualité cinéma 4K/8K',
                    'Capsules motion design 2D/3D et infographies didactiques',
                    'Production d’émissions TV, plateaux multicaméras et livestreams',
                    'Enregistrement voix off multilingue, traduction et mixage audio'
                ],
                'order' => 4,
                'is_active' => true,
            ],
            [
                'title' => 'Design graphique, supports & solutions de communication',
                'slug' => 'design-graphique-supports-solutions',
                'category_name' => 'Design & Print',
                'tagline' => 'Chartes graphiques, supports imprimés, signalétique et branding',
                'description' => 'Nous concevons et réalisons l’ensemble des supports de communication visuelle nécessaires à la réussite des projets : identité visuelle, design graphique, supports imprimés, signalétique, présentations et outils promotionnels. FBCOM veille à garantir une cohérence graphique et un rendu professionnel.',
                'icon' => 'sparkles',
                'cover_image' => 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
                'deliverables' => [
                    'Création et refonte d’identités visuelles et chartes graphiques',
                    'Édition et supports imprimés (brochures, rapports d’activité, plaquettes)',
                    'Signalétique événementielle, kakémonos et bannières haute définition',
                    'Présentations corporate interactives et templates institutionnels'
                ],
                'order' => 5,
                'is_active' => true,
            ],
        ];

        Service::truncate();
        foreach ($services as $service) {
            Service::updateOrCreate(['slug' => $service['slug']], $service);
        }

        // 4. 8 Références Officielles FBCOM 2022-2025 (R3)
        $projects = [
            [
                'title' => 'XIXᵉ Congrès Mondial de l’Eau — Marrakech 2025',
                'slug' => 'xixe-congres-mondial-eau',
                'client' => 'Ministère de l’Équipement et de l’Eau & DGE',
                'year' => '2025',
                'category' => 'Production Audiovisuelle & 3D',
                'description' => 'Production intégrale d’un film promotionnel et institutionnel de prestige à l’occasion du XIXᵉ Congrès Mondial de l’Eau à Marrakech.',
                'cover_image' => 'https://img.youtube.com/vi/KoRJ7JxoUMc/hqdefault.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=KoRJ7JxoUMc',
                'gallery' => [
                    'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop',
                    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Film Promotionnel', 'Scénographie', 'Captation 4K', 'Post-production'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => '23ᵉ Campagne Nationale & Plateforme GISSR AMANE',
                'slug' => 'gissr-amane-campagne-nationale',
                'client' => 'Ministère de la Solidarité & UNFPA',
                'year' => '2025',
                'category' => 'Campagne Digitale & TV',
                'description' => 'Conception et réalisation de la campagne nationale de lutte contre la violence à l’égard des femmes et capsule 3D immersive pour le lancement de GISSR AMANE.',
                'cover_image' => 'https://img.youtube.com/vi/kPP8Mh8Dz8w/hqdefault.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=kPP8Mh8Dz8w',
                'gallery' => [
                    'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Spot TV', 'Capsule 3D', 'Plan Média', 'Réseaux Sociaux'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Émission Officielle “AJI N’Dakrou” & Rencontres CESE',
                'slug' => 'aji-ndakrou-cese',
                'client' => 'Conseil Économique, Social et Environnemental (CESE)',
                'year' => '2024',
                'category' => 'Production Audiovisuelle',
                'description' => 'Production exécutive du 3ᵉ numéro de l’émission de débat public “AJI N’Dakrou” et organisation logistique des rencontres institutionnelles du CESE.',
                'cover_image' => 'https://img.youtube.com/vi/6qX-adG06iQ/hqdefault.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=6qX-adG06iQ',
                'gallery' => [
                    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Production TV', 'Plateau Multicaméras', 'Régie Direct', 'Montage'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Capsules Motion Design en 3 Dialectes & Spot Radio 3D',
                'slug' => 'justice-capsules-motion-design',
                'client' => 'Ministère de la Justice',
                'year' => '2024',
                'category' => 'Motion Design & 3D',
                'description' => 'Conception de capsules didactiques en motion design déclinées en 3 dialectes, enregistrement voix-off multilingue, double langage des signes et capsule 3D.',
                'cover_image' => 'https://img.youtube.com/vi/4qy-h4p7KhQ/hqdefault.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=4qy-h4p7KhQ',
                'gallery' => [
                    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Motion Design 2D/3D', 'Traduction Dialectes', 'Langage des Signes', 'Spot Radio'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Achat d’Espaces Publicitaires & Diffusion Stratégique',
                'slug' => 'ram-add-espaces-publicitaires',
                'client' => 'Royal Air Maroc (RAM) & ADD',
                'year' => '2024-2025',
                'category' => 'Communication & Médias',
                'description' => 'Plan média, achat d’espaces publicitaires et pilotage de campagnes de visibilité pour le compte de la compagnie nationale RAM et de l’Agence de Développement du Digital.',
                'cover_image' => 'https://img.youtube.com/vi/JKyLQNJw0LI/hqdefault.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=JKyLQNJw0LI',
                'gallery' => [
                    'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Plan Média', 'Achat d’Espaces', 'Campagne Digitale', 'Reporting KPI'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Morocco Awards 2022 — Cérémonie du Football Marocain',
                'slug' => 'morocco-awards-2022',
                'client' => 'DUSHOW Maroc',
                'year' => '2022',
                'category' => 'Événementiel & Branding',
                'description' => 'Stratégie globale de communication, charte graphique exclusive et déploiement de la communication digitale pour la grande soirée des trophées du football.',
                'cover_image' => 'https://img.youtube.com/vi/6MBRdawJcNo/hqdefault.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=6MBRdawJcNo',
                'gallery' => [
                    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Charte Graphique', 'Branding Événementiel', 'Social Media Live', 'Relations Presse'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Plateau TV Live Broadcast & Régie Multicaméras',
                'slug' => 'festival-national-film-direct-tv',
                'client' => 'Festival National du Film',
                'year' => '2023',
                'category' => 'Production Audiovisuelle',
                'description' => 'Mise en place d’un plateau de télévision en direct avec régie multicaméras HD, son broadcast et diffusion en temps réel lors du Festival National du Film.',
                'cover_image' => 'https://img.youtube.com/vi/KoRJ7JxoUMc/hqdefault.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=KoRJ7JxoUMc',
                'gallery' => [
                    'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Plateau TV', 'Régie Multicaméras HD', 'Son Broadcast', 'Livestreaming'],
                'is_featured' => true,
                'is_published' => true,
            ],
            [
                'title' => 'Visioconférence Internationale & Régie Hybride',
                'slug' => 'laba-groupe-environnement',
                'client' => 'LABA Groupe — Journée de l’Environnement',
                'year' => '2022',
                'category' => 'Événementiel & Régie',
                'description' => 'Régie audiovisuelle complète, captation, visioconférence interactive sécurisée et support technique garanti pour la Journée Mondiale de l’Environnement.',
                'cover_image' => 'https://img.youtube.com/vi/6qX-adG06iQ/hqdefault.jpg',
                'video_url' => 'https://www.youtube.com/watch?v=6qX-adG06iQ',
                'gallery' => [
                    'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1000&auto=format&fit=crop'
                ],
                'services_performed' => ['Régie Hybride', 'Captation Vidéo', 'Visioconférence Sécurisée', 'Assistance Technique'],
                'is_featured' => false,
                'is_published' => true,
            ],
        ];

        Project::truncate();
        foreach ($projects as $project) {
            Project::updateOrCreate(['slug' => $project['slug']], $project);
        }

        // 5. Partenaires & Clients Officiels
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

        Partner::truncate();
        foreach ($partners as $partner) {
            Partner::create($partner);
        }

        // 6. Demandes de Devis (Quotes)
        $quotes = [
            [
                'reference' => 'DEV-2026-001',
                'service_type' => 'Événementiel & Organisation de Manifestations',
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
                'service_type' => 'Production audiovisuelle, 3D & motion design',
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
                'service_type' => 'Communication institutionnelle & digitale',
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
            QuoteRequest::updateOrCreate(['reference' => $quote['reference']], $quote);
        }

        // 7. Messages de contact de test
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
            ContactMessage::create($msg);
        }

        // 8. Paramètres du site (Slogan, Leadership, Valeurs R3)
        $settings = [
            'site_name' => 'FBCOM SARL AU',
            'slogan' => '« Le plaisir de communiquer »',
            'tagline' => 'Le plaisir de communiquer',
            'direction_generale' => 'Boufala Faiza',
            'directrice_generale' => 'Boufala Faiza',
            'valeurs' => 'Maîtrise & rigueur, Création utile, Responsabilité & éthique professionnelle, Engagement opérationnel',
            'missions' => 'Accompagner les institutions, entreprises et organisations dans la valorisation de leur image et la réussite de leurs projets grâce à une approche globale alliant réflexion stratégique, créativité et exécution opérationnelle sur mesure.',
            'vision' => 'S’imposer comme l’acteur de référence dans les domaines de la communication globale et de l’événementiel, en intégrant les nouvelles technologies d’image, l’art narratif et les réalités du terrain.',
            'phone' => '+212 5 22 00 00 00',
            'email' => 'contact@fbcom.ma',
            'address' => 'Casablanca, Maroc',
            'facebook' => 'https://facebook.com/fbcom',
            'instagram' => 'https://instagram.com/fbcom.ma',
            'linkedin' => 'https://linkedin.com/company/fbcom',
            'youtube' => 'https://youtube.com/@FBcommunicationz',
        ];

        foreach ($settings as $k => $v) {
            SiteSetting::updateOrCreate(['key' => $k], ['value' => $v]);
        }
    }
}
