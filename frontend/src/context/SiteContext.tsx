'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'fr' | 'en';
export type Theme = 'light' | 'dark';

export interface Translations {
  nav: {
    home: string;
    services: string;
    projects: string;
    about: string;
    team: string;
    contact: string;
    contactUs: string;
  };
  hero: {
    slogan: string;
    titlePart1: string;
    titlePart2: string;
    desc1: string;
    desc2: string;
    stat1Value: string;
    stat1Label: string;
    stat2Value: string;
    stat2Label: string;
    stat3Value: string;
    stat3Label: string;
    soundOn: string;
    soundOff: string;
  };
  partners: {
    title: string;
    badge: string;
  };
  services: {
    bullet: string;
    title: string;
    subtitle: string;
    allServices: string;
    contactFor: string;
    included: string;
    items: {
      title: string;
      category: string;
      desc: string;
    }[];
  };
  intro: {
    bullet: string;
    title: string;
    whoWeAre: string;
    slogan: string;
    p1: string;
    p2: string;
  };
  values: {
    bullet: string;
    teamBtn: string;
    title: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    hdBadge: string;
  };
  testimonials: {
    bullet: string;
    title: string;
    subtitle: string;
    certified: string;
  };
  cta: {
    slogan: string;
    title: string;
    desc: string;
    btn: string;
    address: string;
  };
  footer: {
    desc: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    rights: string;
    legal: string;
    privacy: string;
    contactForm: string;
  };
  aboutPage: {
    kicker: string;
    title: string;
    subtitle: string;
    badge: string;
    whoWeAreTitle: string;
    whoWeAreP1: string;
    whoWeAreP2: string;
    metrics: {
      val1: string; label1: string;
      val2: string; label2: string;
      val3: string; label3: string;
    };
    missionTitle: string;
    missionDesc: string;
    visionTitle: string;
    visionDesc: string;
    pillarsKicker: string;
    pillarsTitle: string;
    values: { title: string; desc: string }[];
    ctaBtn: string;
  };
  servicesPage: {
    kicker: string;
    title: string;
    subtitle: string;
    domainLabel: string;
    includedHeader: string;
    contactBtn: string;
    bannerTitle: string;
    bannerDesc: string;
    bannerBtn: string;
  };
  teamPage: {
    kicker: string;
    title: string;
    subtitle: string;
    part1Kicker: string;
    part1Title: string;
    part1Badge: string;
    dgBadge: string;
    dgName: string;
    dgTitle: string;
    dgDesc: string;
    roles: { role: string; name: string; title: string; desc: string }[];
    part2Kicker: string;
    part2Title: string;
    part2Badge: string;
    categories: {
      category: string;
      items: string[];
    }[];
    ctaBtn: string;
  };
  contactPage: {
    kicker: string;
    title: string;
    subtitle: string;
    hqTitle: string;
    hqAddress: string;
    emailTitle: string;
    emailSub: string;
    legalTitle: string;
    legalDesc: string;
    legalSlogan: string;
    formTitle: string;
    formName: string;
    formCompany: string;
    formEmail: string;
    formPhone: string;
    formSubject: string;
    formMessage: string;
    formSend: string;
    formSending: string;
    successTitle: string;
    successDesc: string;
    errorMsg: string;
  };
}

export const translationsData: Record<Language, Translations> = {
  fr: {
    nav: {
      home: 'Accueil',
      services: 'Services',
      projects: 'Réalisations',
      about: 'À Propos',
      team: 'Moyens Humains',
      contact: 'Contact',
      contactUs: 'Contactez-nous',
    },
    hero: {
      slogan: '« Le plaisir de communiquer »',
      titlePart1: 'L\'art de sublimer vos projets',
      titlePart2: 'par la vidéo, la communication & l\'événementiel',
      desc1: 'Agence leader basée à Rabat, FBCOM accompagne les institutions publiques, les ministères et les grandes entreprises dans la conception de productions audiovisuelles d’exception, de dispositifs événementiels d’envergure et de campagnes de communication stratégiques.',
      desc2: 'De la réflexion conceptuelle au déploiement opérationnel sur le terrain, nous conjuguons exigence artistique, technologies de pointe (cinéma 4K/6K, modélisation 3D, scénographie immersive) et maîtrise rigoureuse de la chaîne de production.',
      stat1Value: '+14 Ans',
      stat1Label: 'D\'expertise au Maroc',
      stat2Value: '100%',
      stat2Label: 'Projets Réels Livrés',
      stat3Value: 'Rabat',
      stat3Label: 'Quartier Hassan',
      soundOn: 'Activer le son',
      soundOff: 'Couper le son',
    },
    partners: {
      title: 'Nos partenaires & clients',
      badge: 'Ils nous font confiance',
    },
    services: {
      bullet: 'nos domaines d\'expertise',
      title: 'Solutions complètes en communication & événementiel',
      subtitle: 'De la réflexion stratégique à l’exécution technique, FBCOM déploie une offre intégrée pour valoriser votre image et donner à vos messages une portée pérenne.',
      allServices: 'Voir tous les services',
      contactFor: 'Nous contacter pour',
      included: 'Prestations incluses :',
      items: [
        {
          title: 'Événementiel & organisation de manifestations',
          category: 'Événementiel',
          desc: 'FBCOM conçoit, organise et coordonne des événements institutionnels, corporate et promotionnels, de la phase de réflexion à la mise en œuvre opérationnelle.',
        },
        {
          title: 'Communication institutionnelle & digitale',
          category: 'Communication',
          desc: 'Nous accompagnons les institutions et les marques dans l’élaboration et le déploiement de stratégies de communication adaptées à leurs objectifs.',
        },
        {
          title: 'Production audiovisuelle, 3D & motion design',
          category: 'Audiovisuel',
          desc: 'FBCOM assure la conception et la production de contenus audiovisuels professionnels destinés à l’information, à la sensibilisation et à la promotion.',
        },
        {
          title: 'Aménagement, habillage & équipement de stands et d’espaces',
          category: 'Stands & Espaces',
          desc: 'FBCOM propose des solutions complètes d’aménagement et d’équipement de stands et d’espaces événementiels pour salons et forums.',
        },
        {
          title: 'Design graphique, supports & solutions de communication',
          category: 'Design Graphique',
          desc: 'Nous concevons et réalisons l’ensemble des supports de communication visuelle nécessaires à la réussite des projets.',
        },
      ],
    },
    intro: {
      bullet: 'présentation & mission',
      title: 'PRÉSENTATION GÉNÉRALE',
      whoWeAre: 'Qui sommes-nous',
      slogan: '« Le plaisir de communiquer »',
      p1: 'FBCOM Sarl AU est une agence de communication et d’événementiel à dimension globale, spécialisée dans la conception, la production et la mise en œuvre de projets de communication innovants et à fort impact.',
      p2: 'Forte d’une approche créative et stratégique, FBCOM accompagne les institutions, entreprises et organisations dans la valorisation de leur image et la réussite de leurs projets les plus exigeants.',
    },
    values: {
      bullet: 'nos valeurs fondamentales',
      teamBtn: 'Découvrez notre équipe',
      title: 'Ce qui guide chacune de nos actions',
      items: [
        {
          title: 'Maîtrise & Rigueur',
          desc: 'Un cadre de travail structuré et une exécution millimétrée garantissant la réussite de chaque mission événementielle et audiovisuelle.',
        },
        {
          title: 'Création Utile',
          desc: 'Une créativité orientée vers des résultats concrets, valorisant durablement l\'image et l\'impact stratégique de nos partenaires.',
        },
        {
          title: 'Responsabilité & Éthique',
          desc: 'Intégrité, transparence et respect scrupuleux de nos engagements, de la conformité légale et des délais impartis.',
        },
        {
          title: 'Engagement Opérationnel',
          desc: 'Une implication totale de nos équipes, sur le terrain comme en studio de post-production, de la conception à la livraison finale.',
        },
      ],
    },
    projects: {
      kicker: 'Portfolio & Réalisations',
      title: 'Nos Réalisations',
      subtitle: 'Découvrez nos productions audiovisuelles, films institutionnels et campagnes nationales réalisés au Maroc.',
      hdBadge: '1080p Full HD',
    },
    testimonials: {
      bullet: 'témoignages & retours d\'expérience',
      title: 'Confiance & Rigueur',
      subtitle: 'La satisfaction de nos partenaires institutionnels et entreprises est au cœur de chaque mission déployée par FBCOM.',
      certified: '(Références certifiées)',
    },
    cta: {
      slogan: '« Le plaisir de communiquer »',
      title: 'Donnons vie à vos projets',
      desc: 'Contactez l’équipe FBCOM pour concevoir vos événements d\'envergure, vos campagnes institutionnelles et vos productions audiovisuelles d\'exception.',
      btn: 'Prendre contact avec nous',
      address: 'Quartier Hassan, Rabat — Maroc',
    },
    footer: {
      desc: 'FBCOM SARL AU — Événementiel institutionnel, Communication globale et Production audiovisuelle.',
      navTitle: 'Navigation',
      servicesTitle: 'Pôles d\'Expertise',
      contactTitle: 'Siège & Contact',
      rights: 'Tous droits réservés.',
      legal: 'Mentions légales',
      privacy: 'Politique de confidentialité',
      contactForm: 'Formulaire de contact',
    },
    aboutPage: {
      kicker: 'notre identité & engagements',
      title: 'PRÉSENTATION GÉNÉRALE',
      subtitle: 'FBCOM SARL AU — Acteur dynamique et innovant dans les domaines de l’événementiel, de la communication et de la production au Maroc.',
      badge: '« Le plaisir de communiquer » • Fondée en 2010',
      whoWeAreTitle: 'Qui sommes-nous ?',
      whoWeAreP1: 'FBCOM Sarl AU est un acteur dynamique et innovant dans les domaines de l’événementiel, de la communication et de la production. Depuis sa création en 2010, nous nous sommes engagés à transformer les idées en réalités marquantes, en fournissant des services de haute qualité qui dépassent les attentes de nos clients.',
      whoWeAreP2: 'Basée à Rabat (Quartier Hassan), FBCOM accompagne les institutions publiques, les ministères et les grandes entreprises à travers tout le Royaume du Maroc dans la conception, la coordination et le déploiement de leurs manifestations, campagnes citoyennes et films audiovisuels.',
      metrics: {
        val1: '2010', label1: 'Année de Création',
        val2: '100+', label2: 'Projets & Réalisations Majeures',
        val3: 'Rabat', label3: 'Siège Social (Quartier Hassan)',
      },
      missionTitle: 'Notre Mission',
      missionDesc: 'Créer des expériences immersives et des solutions de communication sur mesure qui captivent et inspirent notre public tout en répondant aux objectifs stratégiques de nos partenaires.',
      visionTitle: 'Notre Vision',
      visionDesc: 'Être le partenaire de référence au Maroc pour la conception et la réalisation de projets événementiels et audiovisuels d\'envergure, alliant créativité, technologie et excellence opérationnelle.',
      pillarsKicker: 'nos piliers',
      pillarsTitle: 'Nos 4 Valeurs Fondamentales',
      values: [
        {
          title: 'Maîtrise & Rigueur',
          desc: 'Un cadre de travail structuré et une exécution millimétrée garantissant la réussite de chaque mission.'
        },
        {
          title: 'Création Utile',
          desc: 'Une créativité orientée vers des résultats concrets, valorisant durablement l’image et l’impact de nos partenaires.'
        },
        {
          title: 'Responsabilité & Éthique Professionnelle',
          desc: 'Intégrité, transparence et respect scrupuleux de nos engagements, de la conformité légale et des délais impartis.'
        },
        {
          title: 'Engagement Opérationnel',
          desc: 'Une implication totale de nos équipes, sur le terrain comme en studio, de la conception initiale à la livraison finale.'
        }
      ],
      ctaBtn: 'Collaborer avec FBCOM'
    },
    servicesPage: {
      kicker: 'what we do',
      title: 'Nos Prestations & Expertises',
      subtitle: 'Nous concevons et réalisons des solutions sur mesure qui valorisent votre image et maximisent vos conversions.',
      domainLabel: 'Domaine',
      includedHeader: 'Prestations incluses :',
      contactBtn: 'Nous contacter pour',
      bannerTitle: 'Un projet sur mesure en tête ?',
      bannerDesc: 'Discutons de vos besoins et construisons ensemble une solution audiovisuelle et événementielle à forte valeur ajoutée.',
      bannerBtn: 'Demander un devis'
    },
    teamPage: {
      kicker: 'moyens humains & techniques officiels',
      title: 'Notre Équipe & Moyens Techniques',
      subtitle: 'Note officielle des moyens humains et techniques déployés par FBCOM SARL AU pour assurer l’excellence de ses prestations en événementiel, communication et production audiovisuelle.',
      part1Kicker: 'Partie 1',
      part1Title: 'Organigramme & Équipe Humaine',
      part1Badge: 'Profils Qualifiés',
      dgBadge: 'Direction Générale',
      dgName: 'Boufala Faiza',
      dgTitle: 'Directrice Générale de FBCOM SARL AU',
      dgDesc: 'Définition de la stratégie globale, validation des orientations artistiques et éditoriales, supervision managériale et conduite des relations institutionnelles et partenariats de haut niveau.',
      roles: [
        {
          role: 'Production & Réalisation',
          name: 'Réalisateur & Scénariste',
          title: 'Direction Artistique & Écriture',
          desc: 'Écriture des synopsis, storyboards, voix off et concepts visuels. Direction artistique des tournages, conduite d’acteurs et mise en scène.'
        },
        {
          role: 'Image & Photographie',
          name: 'DOP & Chef Opérateur',
          title: 'Directeur de la Photographie',
          desc: 'Cadrage multi-caméras, composition cinématographique, étalonnage de l’éclairage et direction esthétique des prises de vue.'
        },
        {
          role: 'Son & Acoustique',
          name: 'Ingénieur du Son',
          title: 'Prise de Son & Post-Production Audio',
          desc: 'Prise de son directe sur plateau et en extérieur, mixage binaural, design sonore, nettoyage spectral et traitement acoustique.'
        },
        {
          role: 'Post-Production & Motion',
          name: 'Motion Designers & Monteurs',
          title: 'Animation 2D/3D & Infographie',
          desc: 'Montage dynamique, modélisation 3D, habillage d’antenne, animations graphiques de données et effets visuels (VFX).'
        },
        {
          role: 'Pilotage & Projets',
          name: 'Chefs de Projets',
          title: 'Coordination Événementielle & Digitale',
          desc: 'Gestion de planning, logistique de terrain, relation client, coordination technique et respect strict des délais et budgets.'
        },
        {
          role: 'Administration & Finance',
          name: 'Responsable Administratif',
          title: 'Gestion & Conformité',
          desc: 'Suivi contractuel, facturation, conformité légale, marchés publics et gestion administrative de l’entreprise.'
        }
      ],
      part2Kicker: 'Partie 2',
      part2Title: 'Parc Matériel & Moyens Techniques',
      part2Badge: 'Matériel Détenu en Propre',
      categories: [
        {
          category: '1. Production Audiovisuelle & Prise de Vue',
          items: [
            'Boîtiers & Caméras hybrides : Canon EOS R50, Sony ZV-E10',
            'Optiques lumineuses de précision : Sigma 16mm f/1.4 DC DN, Sigma 30mm f/1.4 DC DN',
            'Supports & Stabilisation : Trépieds Manfrotto Compact Action, Fotopro X-Go, Stabilisateur DJI Osmo Mobile SE',
            'Éclairage de studio & plateau : Projecteur Godox SL60W avec softbox octogonale, Panneaux Neewer 660 LED bicolores avec volets',
            'Prise de son HF & reportage : Kit HF Rode Wireless Go II (émetteurs/récepteur sans fil), Micro-cravate Boya BY-M1'
          ]
        },
        {
          category: '2. Équipement Informatique & Conception Graphique',
          items: [
            'Stations de montage Apple : MacBook Pro 14" M2 Max (32 Go RAM unifiée, 1 To SSD haute vitesse)',
            'Stations fixes & portables : Dell XPS & Asus ZenBook Pro i7 haute performance (32 Go RAM, cartes dédiées)',
            'Périphériques de dessin : Tablettes graphiques Wacom Intuos S de haute précision',
            'Affichage haute fidélité : Écrans Dell UltraSharp 27" 4K calibrés & moniteurs LG IPS HDR à colorimétrie certifiée',
            'Unités de stockage sécurisé : SSD externes Samsung T7 Shield et SanDisk Extreme 1 To protégés contre les chocs'
          ]
        },
        {
          category: '3. Logiciels Professionnels de Post-Production (Licences Officielles)',
          items: [
            'Suite Adobe Creative Cloud : Premiere Pro, After Effects, Photoshop, Illustrator, Audition, Media Encoder',
            'Étalonnage cinéma & finalisation : DaVinci Resolve Studio (Blackmagic Design)',
            'Création & modélisation 3D : Blender 3D (Cycles & Eevee render engines)'
          ]
        },
        {
          category: '4. Matériel Événementiel & Scénographique (Interne & Partenaires Référencés)',
          items: [
            'Régie audiovisuelle de direct : Mélangeurs vidéo Blackmagic ATEM Mini Pro ISO',
            'Diffusion sonore de scène : Enceintes amplifiées JBL EON / Yamaha DXR et micros HF Shure SM58 / Sennheiser',
            'Écrans & captation : Écrans LED haute définition (pitch 2.6mm/3.9mm) & moniteurs retour de scène',
            'Éclairage architectural : Projecteurs asservis (Lyres Beam/Spot) et barres LED bicolores / RGBW'
          ]
        },
        {
          category: '5. Solutions d’Impression & Supports de Communication',
          items: [
            'Traceurs grand format pour bâches, vinyles adhésifs, roll-ups et habillages de stands',
            'Presses numériques pour catalogues, brochures, programmes et badges personnalisés sécurisés',
            'Atelier de découpe & façonnage pour finitions premium (pelliculage mat/brillant, vernis sélectif 3D)'
          ]
        },
        {
          category: '6. Télécommunications, Mobilité & Logistique',
          items: [
            'Routeurs 4G/5G professionnels pour transmissions de direct et liaisons haut débit sur site',
            'Flotte de véhicules utilitaires et de transport dédiés au déploiement matériel sur tout le Maroc',
            'Talkies-walkies professionnels UHF longue portée pour la coordination des équipes terrain'
          ]
        }
      ],
      ctaBtn: 'Solliciter l\'expertise FBCOM'
    },
    contactPage: {
      kicker: 'contactez l\'équipe fbcom',
      title: 'Parlons de vos projets',
      subtitle: 'Notre équipe est à votre écoute pour toute demande d’information, consultation ou étude de projet événementiel et audiovisuel.',
      hqTitle: 'Siège Social',
      hqAddress: 'Imm. 30, Appt. 8, Rue Moulay Ahmed Loukili, Quartier Hassan, Rabat — Maroc',
      emailTitle: 'Email Officiel',
      emailSub: 'Réponse rapide sous 24h ouvrées',
      legalTitle: 'FBCOM SARL AU',
      legalDesc: 'Régie & production audiovisuelle, événementiel et communication depuis 2010.',
      legalSlogan: '« Le plaisir de communiquer »',
      formTitle: 'Envoyez-nous un message',
      formName: 'Nom & Prénom *',
      formCompany: 'Organisme / Entreprise',
      formEmail: 'Email *',
      formPhone: 'Téléphone',
      formSubject: 'Sujet *',
      formMessage: 'Message ou Descriptif du Projet *',
      formSend: 'Envoyer le message',
      formSending: 'Envoi...',
      successTitle: 'Message envoyé avec succès !',
      successDesc: 'Merci d’avoir contacté FBCOM. Notre équipe examinera votre demande et reviendra vers vous très rapidement.',
      errorMsg: 'Erreur lors de l’envoi. Veuillez nous contacter directement à contact@fbcom.ma'
    }
  },
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      projects: 'Projects',
      about: 'About',
      team: 'Team',
      contact: 'Contact',
      contactUs: 'Contact Us',
    },
    hero: {
      slogan: '« The pleasure of communicating »',
      titlePart1: 'The art of elevating your projects',
      titlePart2: 'through video, communication & events',
      desc1: 'A leading agency based in Rabat, FBCOM supports public institutions, ministries, and top enterprises in designing exceptional audiovisual productions, large-scale event setups, and strategic communication campaigns.',
      desc2: 'From conceptual thinking to operational field deployment, we combine artistic excellence, cutting-edge technology (4K/6K cinema, 3D modeling, immersive scenography) and rigorous mastery of the production pipeline.',
      stat1Value: '+14 Years',
      stat1Label: 'Of expertise in Morocco',
      stat2Value: '100%',
      stat2Label: 'Real Projects Delivered',
      stat3Value: 'Rabat',
      stat3Label: 'Hassan District',
      soundOn: 'Enable sound',
      soundOff: 'Mute sound',
    },
    partners: {
      title: 'Our partners & clients',
      badge: 'They place their trust in us',
    },
    services: {
      bullet: 'our core expertise',
      title: 'End-to-End Solutions in Communication & Events',
      subtitle: 'From strategic thinking to technical delivery, FBCOM provides an integrated suite of services to elevate your brand image and give your message enduring impact.',
      allServices: 'Explore all services',
      contactFor: 'Contact us regarding',
      included: 'Included deliverables:',
      items: [
        {
          title: 'Event Management & Congress Staging',
          category: 'Events',
          desc: 'FBCOM designs, produces, and coordinates institutional, corporate, and promotional events from initial ideation to on-site execution.',
        },
        {
          title: 'Institutional & Digital Communication',
          category: 'Communication',
          desc: 'We support institutions and major organizations in creating and deploying communication strategies tailored to their core objectives.',
        },
        {
          title: 'Audiovisual Production, 3D & Motion Design',
          category: 'Audiovisual',
          desc: 'FBCOM produces premium audiovisual content designed for public information, strategic awareness campaigns, and national brand promotion.',
        },
        {
          title: 'Exhibition Booth Design, Spatial Fit-Out & Tech Staging',
          category: 'Stands & Spaces',
          desc: 'FBCOM provides turnkey solutions for spatial planning, scenography, and technological equipment for exhibition stands, expos, and summits.',
        },
        {
          title: 'Graphic Design, Brand Identity & Print Solutions',
          category: 'Graphic Design',
          desc: 'We conceive and manufacture comprehensive visual communication collateral necessary for the success of your landmark projects.',
        },
      ],
    },
    intro: {
      bullet: 'agency overview & mission',
      title: 'GENERAL OVERVIEW',
      whoWeAre: 'Who we are',
      slogan: '« The pleasure of communicating »',
      p1: 'FBCOM Sarl AU is a comprehensive communication and event management agency specializing in designing, producing, and executing innovative, high-impact communication projects.',
      p2: 'Powered by a creative and strategic methodology, FBCOM supports institutions, corporations, and organizations in advancing their brand presence and executing their most demanding projects.',
    },
    values: {
      bullet: 'our core values',
      teamBtn: 'Meet our team',
      title: 'What drives every action we take',
      items: [
        {
          title: 'Mastery & Rigor',
          desc: 'A structured workflow and pinpoint execution guaranteeing the success of every event and audiovisual production.',
        },
        {
          title: 'Purposeful Creativity',
          desc: 'Creativity focused on concrete outcomes, sustainably enhancing the visibility and strategic authority of our partners.',
        },
        {
          title: 'Responsibility & Ethics',
          desc: 'Integrity, transparency, and strict adherence to commitments, regulatory compliance, and delivery timelines.',
        },
        {
          title: 'Operational Dedication',
          desc: 'Total involvement from our teams, both on the field and in the post-production studio, from concept to delivery.',
        },
      ],
    },
    projects: {
      kicker: 'Portfolio & Case Studies',
      title: 'Our Featured Work',
      subtitle: 'Explore our audiovisual productions, institutional films, and national campaigns executed across Morocco.',
      hdBadge: '1080p Full HD',
    },
    testimonials: {
      bullet: 'testimonials & verified feedback',
      title: 'Trust & Excellence',
      subtitle: 'The satisfaction of our institutional partners and corporate clients is at the center of every mission delivered by FBCOM.',
      certified: '(Verified References)',
    },
    cta: {
      slogan: '« The pleasure of communicating »',
      title: 'Let\'s Bring Your Projects to Life',
      desc: 'Connect with the FBCOM team to design your landmark events, institutional campaigns, and exceptional audiovisual productions.',
      btn: 'Get in Touch with Us',
      address: 'Hassan District, Rabat — Morocco',
    },
    footer: {
      desc: 'FBCOM SARL AU — Institutional events, comprehensive communication, and high-end video production.',
      navTitle: 'Navigation',
      servicesTitle: 'Fields of Expertise',
      contactTitle: 'Headquarters & Inquiries',
      rights: 'All rights reserved.',
      legal: 'Legal Notice',
      privacy: 'Privacy Policy',
      contactForm: 'Contact Form',
    },
    aboutPage: {
      kicker: 'our identity & commitments',
      title: 'GENERAL OVERVIEW',
      subtitle: 'FBCOM SARL AU — A dynamic and innovative leader in events, communication, and audiovisual production in Morocco.',
      badge: '« The pleasure of communicating » • Founded in 2010',
      whoWeAreTitle: 'Who are we?',
      whoWeAreP1: 'FBCOM Sarl AU is a dynamic and innovative actor in the fields of events, communication, and production. Since our founding in 2010, we have been committed to transforming vision into memorable reality, delivering high-caliber services that exceed client expectations.',
      whoWeAreP2: 'Headquartered in Rabat (Hassan District), FBCOM supports public institutions, ministries, and major enterprises throughout the Kingdom of Morocco in designing, coordinating, and delivering their landmark events, civic campaigns, and cinematic productions.',
      metrics: {
        val1: '2010', label1: 'Year Founded',
        val2: '100+', label2: 'Major Projects Delivered',
        val3: 'Rabat', label3: 'Headquarters (Hassan District)',
      },
      missionTitle: 'Our Mission',
      missionDesc: 'To craft immersive experiences and bespoke communication solutions that captivate and inspire audiences while fulfilling the strategic objectives of our partners.',
      visionTitle: 'Our Vision',
      visionDesc: 'To be Morocco’s premier partner for the conception and production of large-scale event and audiovisual projects, uniting creativity, technology, and operational excellence.',
      pillarsKicker: 'our pillars',
      pillarsTitle: 'Our 4 Core Values',
      values: [
        {
          title: 'Mastery & Precision',
          desc: 'A structured work framework and meticulous execution ensuring the success of every mission.'
        },
        {
          title: 'Purposeful Creativity',
          desc: 'Creativity targeted at concrete results, creating lasting value for our partners’ image and strategic standing.'
        },
        {
          title: 'Responsibility & Professional Ethics',
          desc: 'Integrity, transparency, and strict adherence to commitments, legal standards, and established deadlines.'
        },
        {
          title: 'Operational Dedication',
          desc: 'Total commitment from our teams, on the ground and in the studio, from initial brainstorming to final release.'
        }
      ],
      ctaBtn: 'Partner with FBCOM'
    },
    servicesPage: {
      kicker: 'what we do',
      title: 'Our Services & Capabilities',
      subtitle: 'We engineer and execute tailored solutions that elevate your brand and drive maximum engagement.',
      domainLabel: 'Domain',
      includedHeader: 'Included deliverables:',
      contactBtn: 'Contact us regarding',
      bannerTitle: 'Have a custom project in mind?',
      bannerDesc: 'Let’s discuss your vision and co-create an audiovisual and event solution with proven strategic value.',
      bannerBtn: 'Request a Quote'
    },
    teamPage: {
      kicker: 'official human & technical assets',
      title: 'Our Team & Technical Fleet',
      subtitle: 'Official breakdown of the human talent and cutting-edge technical infrastructure deployed by FBCOM SARL AU across Morocco.',
      part1Kicker: 'Part 1',
      part1Title: 'Organizational Chart & Team',
      part1Badge: 'Certified Specialists',
      dgBadge: 'Executive Leadership',
      dgName: 'Boufala Faiza',
      dgTitle: 'General Director of FBCOM SARL AU',
      dgDesc: 'Formulation of global strategy, endorsement of artistic and editorial visions, operational leadership, and steering high-level institutional partnerships.',
      roles: [
        {
          role: 'Production & Directing',
          name: 'Film Director & Screenwriter',
          title: 'Artistic Direction & Scriptwriting',
          desc: 'Drafting synopses, storyboards, voiceovers, and conceptual treatments. On-set artistic direction, actor coaching, and staging.'
        },
        {
          role: 'Cinematography & Imaging',
          name: 'Director of Photography (DOP)',
          title: 'Head of Camera & Lighting',
          desc: 'Multi-camera framing, cinematic composition, lighting calibration, and the aesthetic direction of all visual captures.'
        },
        {
          role: 'Sound & Acoustics',
          name: 'Audio Engineer',
          title: 'Live Sound & Post-Production Audio',
          desc: 'Direct production audio on set and location, binaural mixing, sound design, spectral cleaning, and acoustic mastering.'
        },
        {
          role: 'Post-Production & Motion',
          name: 'Motion Designers & Editors',
          title: '2D/3D Animation & VFX',
          desc: 'Rhythmic editing, 3D modeling, broadcast package design, visual infographics, and high-end visual effects.'
        },
        {
          role: 'Project Coordination',
          name: 'Project Directors',
          title: 'Event & Digital Coordination',
          desc: 'Timeline management, field logistics, client alignment, technical coordination, and uncompromising adherence to schedules.'
        },
        {
          role: 'Finance & Governance',
          name: 'Administrative Director',
          title: 'Management & Compliance',
          desc: 'Contract monitoring, billing, regulatory compliance, public tender management, and corporate administration.'
        }
      ],
      part2Kicker: 'Part 2',
      part2Title: 'Equipment Fleet & Technical Assets',
      part2Badge: 'In-House Owned Fleet',
      categories: [
        {
          category: '1. Audiovisual Production & Camera Systems',
          items: [
            'Hybrid Camera Bodies: Canon EOS R50, Sony ZV-E10',
            'High-Speed Prime Lenses: Sigma 16mm f/1.4 DC DN, Sigma 30mm f/1.4 DC DN',
            'Stabilization & Rigging: Manfrotto Compact Action tripods, Fotopro X-Go, DJI Osmo Mobile SE stabilizer',
            'Studio & Set Lighting: Godox SL60W with octagonal softbox, Neewer 660 bi-color LED panels with barndoors',
            'Wireless Audio Capture: Rode Wireless Go II dual-channel kit, Boya BY-M1 lavalier microphones'
          ]
        },
        {
          category: '2. High-Performance IT & Design Stations',
          items: [
            'Apple Editing Workstations: MacBook Pro 14" M2 Max (32GB Unified RAM, 1TB high-speed SSD)',
            'Desktop & Mobile Workstations: Dell XPS & Asus ZenBook Pro i7 (32GB RAM, dedicated GPU)',
            'Creative Tablets: Wacom Intuos S precision drawing tablets',
            'Color-Accurate Displays: Dell UltraSharp 27" 4K calibrated monitors & LG IPS HDR screens',
            'Secure Storage Units: Samsung T7 Shield & SanDisk Extreme 1TB drop-resistant external SSDs'
          ]
        },
        {
          category: '3. Professional Post-Production Software (Licensed)',
          items: [
            'Adobe Creative Cloud: Premiere Pro, After Effects, Photoshop, Illustrator, Audition, Media Encoder',
            'Cinematic Color Grading: DaVinci Resolve Studio (Blackmagic Design)',
            '3D Modeling & Rendering: Blender 3D (Cycles & Eevee rendering pipelines)'
          ]
        },
        {
          category: '4. Live Event & Scenography Infrastructure',
          items: [
            'Live Broadcast Switchers: Blackmagic ATEM Mini Pro ISO',
            'Stage Sound Reinforcement: JBL EON / Yamaha DXR powered speakers & Shure SM58 / Sennheiser wireless mics',
            'Video Walls & Displays: High-resolution LED screens (pitch 2.6mm/3.9mm) & stage confidence monitors',
            'Architectural Lighting: Intelligent moving heads (Beam/Spot) and bi-color / RGBW LED wash bars'
          ]
        },
        {
          category: '5. Large-Format Printing & Production Media',
          items: [
            'Grand-format plotters for vinyl, canvas, roll-up banners, and exhibition booth cladding',
            'Digital production presses for brochures, commemorative programs, and secure credentials',
            'Finishing workshop for premium touches (matte/gloss lamination, 3D spot UV varnish)'
          ]
        },
        {
          category: '6. Telecommunications, Mobility & Logistics',
          items: [
            'Industrial 4G/5G bonding routers for reliable live streaming and on-site high-speed connectivity',
            'Dedicated transport fleet for nationwide equipment deployment across Morocco',
            'Professional long-range UHF transceivers for real-time field team communication'
          ]
        }
      ],
      ctaBtn: 'Consult FBCOM\'s Specialists'
    },
    contactPage: {
      kicker: 'get in touch with fbcom',
      title: 'Let\'s Discuss Your Next Venture',
      subtitle: 'Our specialists are ready to address your inquiries, consultations, or upcoming project briefings.',
      hqTitle: 'Headquarters',
      hqAddress: 'Bldg. 30, Apt. 8, Moulay Ahmed Loukili St., Hassan District, Rabat — Morocco',
      emailTitle: 'Official Inquiries',
      emailSub: 'Prompt reply within 24 business hours',
      legalTitle: 'FBCOM SARL AU',
      legalDesc: 'Audiovisual production, live events, and strategic communications established in 2010.',
      legalSlogan: '« The pleasure of communicating »',
      formTitle: 'Send Us a Message',
      formName: 'Full Name *',
      formCompany: 'Organization / Company',
      formEmail: 'Email Address *',
      formPhone: 'Phone Number',
      formSubject: 'Subject *',
      formMessage: 'Project Description or Message *',
      formSend: 'Send Message',
      formSending: 'Sending...',
      successTitle: 'Message Dispatched Successfully!',
      successDesc: 'Thank you for reaching out to FBCOM. Our team will review your project requirements and get in touch shortly.',
      errorMsg: 'Transmission error. Please contact us directly at contact@fbcom.ma'
    }
  },
};

interface SiteContextType {
  theme: Theme;
  lang: Language;
  t: Translations;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
  toggleLang: () => void;
  setLang: (l: Language) => void;
}

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');
  const [lang, setLangState] = useState<Language>('fr');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read stored preferences
    const storedTheme = localStorage.getItem('fbcom_theme') as Theme | null;
    const storedLang = localStorage.getItem('fbcom_lang') as Language | null;

    if (storedTheme === 'dark' || storedTheme === 'light') {
      setThemeState(storedTheme);
      applyTheme(storedTheme);
    } else {
      applyTheme('light');
    }

    if (storedLang === 'en' || storedLang === 'fr') {
      setLangState(storedLang);
      document.documentElement.lang = storedLang;
    }

    setMounted(true);
  }, []);

  const applyTheme = (t: Theme) => {
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('fbcom_theme', newTheme);
    applyTheme(newTheme);
  };

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  };

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('fbcom_lang', newLang);
    document.documentElement.lang = newLang;
  };

  const toggleLang = () => {
    const nextLang: Language = lang === 'fr' ? 'en' : 'fr';
    setLang(nextLang);
  };

  const t = translationsData[lang];

  return (
    <SiteContext.Provider
      value={{
        theme,
        lang,
        t,
        toggleTheme,
        setTheme,
        toggleLang,
        setLang,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
}
