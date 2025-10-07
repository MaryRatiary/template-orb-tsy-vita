import React from 'react';
import Orb from './Orb';
import ScrollReveal from './ScrollReveal';
import './App.css';

export default function Accueil() {
  return (
    <div className="accueil">
      <header className="topbar !fixed">
        <div className="brand">
          <div className="logo">Œ</div>
          <div className="brand-text">Orbelis</div>
        </div>
        <nav className="nav">
          <a className="nav-link" href="#projects">Projets</a>
          <a className="nav-link" href="#services">Services</a>
          <a className="nav-link" href="#contact">Contact</a>
        </nav>
            <div className="demo-toggle" aria-hidden>
        <span className="toggle-label">sombre</span>
        <label className="switch">
          <input type="checkbox" />
          <span className="slider" />
        </label>
      </div>
      </header>

      {/* Orb en arrière-plan */}
      <Orb hoverIntensity={0.6} rotateOnHover={true} hue={220} forceHoverState={false} />

      <main className="hero" role="main">
        <div className="hero-content">
          <div className="overline">Studio • Design & Création</div>
          <h1 className="title">
            Orbelis — Design et création
          </h1>

          {/* cta kept in hero */}
          <div className="cta">
            <a className="btn btn-primary" href="#projects">Voir nos projets</a>
            <a className="btn btn-secondary" href="#contact">Parlez-nous</a>
          </div>
        </div>
      </main>

      {/* DESCRIPTION SECTION */}
      <section className="description-section" aria-label="Description">
        <div className="description-inner">
          <ScrollReveal
            baseOpacity={0}
            enableBlur={true}
            baseRotation={5}
            blurStrength={10}
          >
            {"Nous concevons des identités visuelles, interfaces et expériences mémorables. Du concept à la réalisation, Orbelis transforme vos idées en créations élégantes et fonctionnelles."}
          </ScrollReveal>
        </div>
      </section>

      {/* EXTRA CONTENT: grid layout (3 textes distincts) + 2 labels verticaux */}
      <section className="extra-content">
        <div className="extra-grid">
          <div className="extra-center">
            <ScrollReveal
              baseOpacity={0}
              enableBlur={true}
              baseRotation={4}
              blurStrength={8}
              textClassName="text-[clamp(0.95rem,1.8vw,1rem)]"
            >
              {"Orbelis conçoit des expériences numériques sur-mesure : identité, interface, animation et prototypage pour des produits qui impactent."}
            </ScrollReveal>
          </div>

          <div className="extra-left">
            <ScrollReveal
              baseOpacity={0}
              enableBlur={true}
              baseRotation={4}
              blurStrength={8}
              textClassName="text-[clamp(0.9rem,1.6vw,0.95rem)]"
            >
              {"Direction artistique, design system et guidelines — nous traduisons stratégie en éléments visuels cohérents et réutilisables."}
            </ScrollReveal>
          </div>

          <div className="extra-right">
            <ScrollReveal
              baseOpacity={0}
              enableBlur={true}
              baseRotation={4}
              blurStrength={8}
              textClassName="text-[clamp(0.9rem,1.6vw,0.95rem)]"
            >
              {"Recherche utilisateur, tests et itérations — placer l'utilisateur au centre pour des interfaces claires et efficaces."}
            </ScrollReveal>
          </div>
        </div>

        {/* petits labels verticaux, décoratifs */}
        <div className="vertical-label left">Services • Identité • UI</div>
        <div className="vertical-label right">Contact • Collaboration</div>
      </section>

      {/* <footer className="site-footer">
        <div className="footer-inner">
          <div>© {new Date().getFullYear()} Orbelis</div>
          <nav className="footer-nav">
            <a href="#services">Services</a>
            <a href="#privacy">Confidentialité</a>
          </nav>
        </div>
      </footer> */}

  
    </div>
  );
}
