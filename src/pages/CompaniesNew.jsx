import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/shared/Button';
import PartnerLogo from '../components/shared/PartnerLogo';
import HeroSection from '../components/shared/HeroSection';
import PricingSection from '../components/pricing/PricingSection';
import candidatImage from '../assets/images/image_candidat.png';
import franceTravailLogo from '../assets/images/francetravail.jpg';
import './CompaniesNew.css';

const CompaniesNew = () => {
  const [activeModal, setActiveModal] = useState(null);

  // Partners data - Same as Candidates.jsx
  const partners = [
    { name: 'UNML', color: '#0050A0', domain: 'unml.info' },
    { name: 'Bpifrance', color: '#003DA5', domain: 'bpifrance.fr' },
    { name: 'BGE', color: '#E30613', domain: 'bge.asso.fr' },
    { name: 'France Travail', color: '#FFC845', domain: 'francetravail.fr', logo: franceTravailLogo },
    { name: 'Indeed', color: '#2164F3', domain: 'indeed.com' },
    { name: 'Monster', color: '#6E46AE', domain: 'monster.fr' },
    { name: 'LinkedIn', color: '#0A66C2', domain: 'linkedin.com' },
    { name: 'APEC', color: '#00A0DC', domain: 'apec.fr' }
  ];

  // Dupliquer les partenaires pour un défilement infini
  const duplicatedPartners = [...partners, ...partners, ...partners];

  // Problems data - Traditional methods comparison
  const problems = [
    {
      title: 'Pôle Emploi / Indeed',
      description: 'Profils non qualifiés, ou qui ne répondent jamais.'
    },
    {
      title: 'LinkedIn',
      description: 'Profils trop génériques, pas spécialisés dans les métiers techniques de l\'industrie.'
    },
    {
      title: 'Cabinets de recrutement',
      description: '4000 à 8000 € par recrutement. Trop cher et trop long (60 jours).'
    }
  ];

  // Testimonial for Why section
  const whyTestimonial = {
    quote: "On a arrêté de payer des annonces inutiles. Sur Skillijob on voit les profils avant de payer. On a recruté 2 régleurs en 1 semaine pour 80 € au lieu de 6000 €.",
    name: "Marc D.",
    role: "Directeur Usine",
    company: "Plasturgie"
  };

  // Benefits data
  const benefits = [
    {
      title: 'Gagnez du temps dès le départ',
      description: 'Vous accédez directement à des profils disponibles, déjà qualifiés. Nos clients économisent en moyenne 8 à 12 heures par recrutement.',
      stat: '8-12h',
      statLabel: 'économisées par recrutement'
    },
    {
      title: 'Payez pour du concret, pas pour du flou',
      description: 'Vous choisissez les profils. Vous décidez qui rencontrer. Jusqu\'à 4 000 € d\'économies par rapport à un cabinet classique.',
      stat: '4000€',
      statLabel: 'd\'économies vs cabinet classique'
    },
    {
      title: 'Accédez à un vivier actif et ciblé',
      description: 'Tous nos candidats sont appelés, validés et disponibles. Plus de 3 000 profils qualifiés dans les secteurs en tension.',
      stat: '3000+',
      statLabel: 'profils qualifiés'
    },
    {
      title: 'Recrutez rapidement, sereinement',
      description: 'Vous êtes accompagné à chaque étape, jusqu\'à l\'entretien. 80 % de nos clients recrutent en moins de 3 semaines.',
      stat: '80%',
      statLabel: 'recrutent en moins de 3 semaines'
    }
  ];

  // Steps data
  const steps = [
    {
      number: '1',
      title: 'Vous consultez notre vivier de profils disponibles dans votre secteur',
      description: 'Filtrez par métier/zone et pré-sélectionnez vos profils.'
    },
    {
      number: '2',
      title: 'Vous débloquez uniquement ceux qui vous intéressent',
      description: 'Validation en ligne → dossiers complets < 24h (CV, coordonnées, compte-rendu RH).'
    },
    {
      number: '3',
      title: 'Vous les contactez directement pour organiser vos entretiens',
      description: 'Vous contactez directement les candidats ; nous collectons leurs dispos si besoin.'
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      quote: "5 profils reçus en moins de 24h, 3 entretiens planifiés la semaine suivante. Simple et efficace.",
      name: "Mélanie G.",
      role: "DRH",
      company: "Industrie"
    },
    {
      quote: "On a arrêté de trier des CV. On contacte directement des candidats disponibles et motivés.",
      name: "Hugo P.",
      role: "Responsable Exploitation",
      company: "Logistique"
    },
    {
      quote: "Zéro commission à l'embauche, budget maîtrisé. On recommande sans hésiter.",
      name: "Sonia L.",
      role: "Dirigeante",
      company: "BTP"
    },
    {
      quote: "Le compte‑rendu RH nous fait gagner un temps fou. On fait directement les bons entretiens.",
      name: "Yann C.",
      role: "Responsable Recrutement",
      company: "Tertiaire"
    }
  ];

  const heroBadges = ['✓ Recrutement accéléré', '✓ Gain de temps réel'];
  const heroButtons = [
    {
      text: 'Voir les candidats',
      variant: 'primary',
      size: 'large',
      href: 'https://form.jotform.com/252922402753050',
      external: true
    },
    {
      text: 'Déposer une offre d\'emploi',
      variant: 'yellow',
      size: 'large',
      href: 'https://04bhw4ay.rcld.app/dashboard/#/nc/form/42ed82b6-a0b5-40ee-b688-e3a90268657d',
      external: true
    }
  ];

  return (
    <div className="companies-new-page">
      {/* Hero Section */}
      <HeroSection
        title="Recruter en moins de 30 jours."
        subtitle="Contactez 5 profils prêts à l'entretien. Vous n'avez plus qu'à choisir."
        badges={heroBadges}
        buttons={heroButtons}
        note="Accès immédiat à l'Espace Candidats • Envoi < 24h après déblocage"
      />

      {/* Partners Section */}
      <section className="section partners-section">
        <div className="container">
          <div className="partners-header">
            <h2 className="section-title">Nos partenaires</h2>
            <p className="section-subtitle">
              Des acteurs nationaux qui nous accompagnent sur l'emploi.
            </p>
          </div>

          {/* Carousel infini */}
          <div className="partners-carousel-wrapper">
            <div className="partners-carousel-container">
              <motion.div
                className="partners-carousel-track"
                animate={{ x: [0, -(280 * partners.length)] }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 30,
                    ease: "linear"
                  }
                }}
              >
                {duplicatedPartners.map((partner, index) => (
                  <div key={index} className="partners-carousel-slide">
                    <div className="partner-card">
                      {partner.logo ? (
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="partner-logo-image"
                          style={{ maxHeight: '120px', maxWidth: '240px', objectFit: 'contain' }}
                        />
                      ) : (
                        <PartnerLogo name={partner.name} color={partner.color} domain={partner.domain} />
                      )}
                      <div className="partner-name" style={{ color: partner.color }}>
                        {partner.name}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="highlights-section">
        <div className="container">
          <div className="highlights">
            <h3 className="highlights-title">En clair, Skillijob c'est :</h3>
            <div className="highlights-row">
              <div className="highlight-item">
                <div className="icon-wrapper">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6C00FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path>
                    <path d="M12 18V6"></path>
                  </svg>
                </div>
                <p className="kpi-small">Jusqu'à</p>
                <p className="kpi-large">4 000 €*</p>
                <p className="kpi-desc">d'Économies par recrutement vs cabinet classique</p>
              </div>

              <div className="highlight-item">
                <div className="icon-wrapper">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6B3BFF" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <p className="kpi-small">Jusqu'à</p>
                <p className="kpi-large">50 H</p>
                <p className="kpi-desc">de gain de temps sur le processus de recrutement</p>
              </div>

              <div className="highlight-item">
                <div className="icon-wrapper">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6B3BFF" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="8.5" cy="7" r="4"></circle>
                    <polyline points="17 11 19 13 23 9"></polyline>
                  </svg>
                </div>
                <p className="kpi-small">Plus de</p>
                <p className="kpi-large">3 000</p>
                <p className="kpi-desc">profils qualifiés disponibles dans nos secteurs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Section - Problems - Glass Cards */}
      <section
        aria-labelledby="why-title"
        className="problems-section"
        id="pourquoi"
      >
        <div className="container">
          <h2 className="section-title problems-title" id="why-title">
            Vous n'arrivez pas à trouver de bons profils industrie ?
          </h2>
          <p className="section-sub problems-subtitle">
            Les méthodes traditionnelles sont trop lentes ou trop chères.
          </p>
          <div className="problems-grid">
            {problems.map((problem, idx) => (
              <div key={idx} className="problem-card">
                <h3 className="problem-title">{problem.title}</h3>
                <p className="problem-description">{problem.description}</p>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="why-testimonial">
            <div className="testimonial-content">
              <svg className="quote-icon" width="40" height="40" viewBox="0 0 24 24" fill="none">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z" fill="currentColor" />
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z" fill="currentColor" />
              </svg>
              <p className="testimonial-quote">{whyTestimonial.quote}</p>
              <div className="testimonial-author">
                <strong>{whyTestimonial.name}</strong>
                <span>{whyTestimonial.role}, {whyTestimonial.company}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section aria-labelledby="benefits-title" id="avantages" className="benefits-section">
        <div className="container">
          {/* Top Stats Bar */}
          <div className="benefits-stats-bar">
            <div className="stats-bar-content">
              <div className="stats-bar-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="8.5" cy="7" r="4"></circle>
                  <polyline points="17 11 19 13 23 9"></polyline>
                </svg>
              </div>
              <div className="stats-bar-text">
                <strong>250+ profils consultables</strong>
                <span>Techniciens d'usinage, Programmeurs CN, Régleurs, Ajusteurs, Tourneurs-fraiseurs</span>
              </div>
            </div>
          </div>

          {/* Benefits Cards */}
          <div className="benefits-cards-grid">
            <div className="benefit-card-new">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
              <h3>Consultez gratuitement</h3>
              <p>Accès illimité à tous les profils anonymes. Filtrez par métier, localisation, expérience.</p>
              <div className="benefit-price">0€</div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <circle cx="12" cy="16" r="1"></circle>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </div>
              <h3>Payez uniquement si intéressé</h3>
              <p>Un profil vous plaît ? Débloquez-le <strong>(39,80€)</strong> pour obtenir CV + coordonnées. Contactez directement.</p>
              <div className="benefit-price">39,80€ <span className="price-unit">/ profil</span></div>
            </div>

            <div className="benefit-card-new">
              <div className="benefit-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
              </div>
              <h3>Profils actifs et disponibles</h3>
              <p>Tous nos candidats sont pré-qualifiés par notre équipe RH. Disponibilité confirmée.</p>
              <div className="benefit-checkmark">✓</div>
            </div>
          </div>

          {/* Bottom Growth Bar */}
          <div className="benefits-growth-bar">
            <div className="growth-bar-header">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                <polyline points="17 6 23 6 23 12"></polyline>
              </svg>
              <h4>Croissance rapide</h4>
            </div>
            <div className="growth-stats">
              <div className="growth-stat">
                <strong>+30 à 50</strong>
                <span>nouveaux profils qualifiés CHAQUE JOUR grâce à nos campagnes actives sur LinkedIn, Facebook, Indeed</span>
              </div>
              <div className="growth-divider"></div>
              <div className="growth-stat">
                <strong>30 000 CV</strong>
                <span>en base que nous qualifions progressivement</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section aria-labelledby="how-title" id="how" className="how-section-main">
        <div className="container">
          <h2 className="section-title" id="how-title">
            Comment ça marche ?
          </h2>
          <p className="section-sub how-subtitle">
            3 clics pour recruter
          </p>

          {/* 3 Steps */}
          <div className="how-steps-new">
            {/* Step 1 */}
            <div className="how-step-card">
              <div className="step-number">1</div>
              <h3>Inscrivez-vous gratuitement</h3>
              <div className="step-details">
                <p><strong>Créer votre compte en 30 secondes.</strong></p>
                <p>Accès immédiat à toute la CVthèque industrie + Publication d'offres ILLIMITÉES.</p>
                <div className="step-badge">100% gratuit</div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="how-step-card">
              <div className="step-number">2</div>
              <h3>Consultez & Filtrez</h3>
              <div className="step-details">
                <p>Parcourez tous les profils disponibles (base mise à jour quotidiennement avec <strong>30-50 nouveaux candidats</strong>).</p>
                <p>Filtrez par métier (Technicien d'usinage, Régleur...), zone, expérience. Ajoutez en favoris.</p>
                <div className="step-highlight">
                  <span className="highlight-label">Base en croissance RAPIDE :</span>
                  <span className="highlight-value">30 000 CV en qualification</span>
                </div>
                <div className="step-badge">GRATUIT illimité</div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="how-step-card">
              <div className="step-number">3</div>
              <h3>Débloquez & Contactez</h3>
              <div className="step-details">
                <p>Profil intéressant ? Cliquez 'Contacter' <strong>(39,80€)</strong>.</p>
                <p>Recevez instantanément : <strong>CV complet + Email + Téléphone</strong>.</p>
                <p>Appelez le candidat.</p>
              </div>
            </div>
          </div>

          {/* Plus-Value Section */}
          <div className="how-plus-value">
            <div className="plus-value-header">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 16v-4"></path>
                <path d="M12 8h.01"></path>
              </svg>
              <h3>Notre Plus-Value</h3>
            </div>
            <div className="plus-value-content">
              <h4>Sourcing actif sur les réseaux sociaux</h4>
              <p><strong>On ne se contente pas d'attendre :</strong> Nous diffusons activement votre offre sur LinkedIn, Facebook, Indeed et nos réseaux partenaires.</p>
              <p>Vous êtes visible partout, même si vous n'êtes pas sur les réseaux sociaux.</p>
              <div className="plus-value-result">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span><strong>Résultat :</strong> Plus de candidatures qualifiées pour vous.</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="how-cta">
            <Button variant="primary" size="large" href="/login?userType=company">
              Commencer Gratuitement
            </Button>
          </div>
        </div>
      </section>

      {/* Guarantees Section */}
      <section className="guarantees-main-section">
        <div className="container">
          <h2 className="guarantees-main-title">Garanties puissantes</h2>

          <div className="guarantees-row">
            <article className="guarantee-card">
              <svg className="card-shape-svg" viewBox="0 0 300 350" preserveAspectRatio="xMidYMid meet">
                <defs>
                  <clipPath id="octagon-clip">
                    <polygon points="90,10 210,10 290,90 290,210 210,290 90,290 10,210 10,90" />
                  </clipPath>
                </defs>
                <polygon
                  points="90,10 210,10 290,90 290,210 210,290 90,290 10,210 10,90"
                  fill="white"
                  stroke="#6C00FF"
                  strokeWidth="6"
                />
              </svg>
              <div className="card-content">
                <h4 className="card-title">Garantie de résultat</h4>
                <p className="card-text">
                  Nous garantissons le nombre de candidats prévus dans le délai convenu, ou nous continuons sans frais.
                </p>
                <div className="card-check">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              </div>
            </article>

            <article className="guarantee-card">
              <svg className="card-shape-svg" viewBox="0 0 300 350" preserveAspectRatio="xMidYMid meet">
                <polygon
                  points="90,10 210,10 290,90 290,210 210,290 90,290 10,210 10,90"
                  fill="white"
                  stroke="#6C00FF"
                  strokeWidth="6"
                />
              </svg>
              <div className="card-content">
                <h4 className="card-title">Garantie remplacement</h4>
                <p className="card-text">
                  Si un candidat ne convient pas ou ne se présente pas, nous le remplaçons gratuitement sous 48h.
                </p>
                <div className="card-check">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              </div>
            </article>

            <article className="guarantee-card">
              <svg className="card-shape-svg" viewBox="0 0 300 350" preserveAspectRatio="xMidYMid meet">
                <polygon
                  points="90,10 210,10 290,90 290,210 210,290 90,290 10,210 10,90"
                  fill="white"
                  stroke="#6C00FF"
                  strokeWidth="6"
                />
              </svg>
              <div className="card-content">
                <h4 className="card-title">Garantie qualité</h4>
                <p className="card-text">
                  Chaque profil est pré-qualifié par nos équipes RH : expérience validée, disponibilité confirmée.
                </p>
                <div className="card-check">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />

      {/* About Section */}
      <section aria-labelledby="about-title" className="about-section" id="apropos">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <h2 className="section-title" id="about-title" style={{ textAlign: 'left', color: '#fff', WebkitTextFillColor: '#fff' }}>
                À propos
              </h2>
              <p style={{ color: '#EAF0F6', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                Skillijob est né sur le terrain, au contact des équipes qui vivent les vraies galères du recrutement : chefs d'équipe, opérateurs, RH, techniciens, dirigeants de PME. Nous avons construit notre modèle avec eux, pour eux : profils validés, accès immédiat, mise en relation rapide.
              </p>
              <ul className="values">
                <li><strong>Obsession opérationnelle :</strong> efficacité, simplicité, résultat.</li>
                <li><strong>Métiers en tension :</strong> Industrie, Logistique, BTP, Transport, Tertiaire…</li>
                <li><strong>Process humain + digital :</strong> préqualification RH obligatoire, données à jour.</li>
              </ul>
            </div>
            <div className="about-stats">
              <div className="facts">
                <span className="tag">20+ ans d’expérience terrain cumulée</span>
                <div className="facts-grid">
                  <div className="fact">
                    <strong>3000+</strong>
                    <span>Profils activés</span>
                  </div>
                  <div className="fact">
                    <strong>8</strong>
                    <span>Secteurs couverts</span>
                  </div>
                  <div className="fact">
                    <strong>{'<'}24h</strong>
                    <span>Après déblocage</span>
                  </div>
                  <div className="fact">
                    <strong>98%</strong>
                    <span>de Satisfaction</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Modal Style */}
      <section className="cta-section-modern">
        <div className="container">
          <div className="cta-modal-wrapper">
            <div className="cta-modal-card">
              <div className="cta-modal-header">
                <h2 className="cta-modal-title">
                  Prêt à accélérer vos recrutements ?
                </h2>
                <p className="cta-modal-subtitle">
                  Aucun engagement • Accès immédiat à l'Espace Candidats • Profils vérifiés RH
                </p>
              </div>

              <div className="cta-modal-actions">
                <div className="cta-action-card">
                  <h3 className="cta-action-title">Explorer les candidats</h3>
                  <p className="cta-action-desc">Parcourez notre vivier de profils qualifiés gratuitement</p>
                  <Button variant="primary" size="large" href="https://form.jotform.com/252922402753050" external>
                    Voir les candidats
                  </Button>
                </div>

                <div className="cta-action-card cta-action-card-highlight">
                  <div className="cta-highlight-badge">Recommandé</div>
                  <h3 className="cta-action-title">Débloquer des profils</h3>
                  <p className="cta-action-desc">Accédez instantanément à 5 candidats prêts à l'entretien</p>
                  <Button variant="yellow" size="large" href="/paiements">
                    Obtenir mes 5 profils qualifiés
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CompaniesNew;
