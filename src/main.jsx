
import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Network,
  Server,
  Code2,
  Cloud,
  Lock,
  Github,
  Linkedin,
  Mail,
  Database,
  Cpu,
  CheckCircle2,
  ArrowRight,
  MapPin,
  GraduationCap,
  Briefcase,
  CalendarDays,
  ExternalLink,
  Sparkles
} from "lucide-react";

import "./styles.css";

import photo from "./assets/photo.png";
import cvImage from "./assets/cvImage.jpg";
import networkTopology from "./assets/network_topology.png";
import ciscoCli from "./assets/cisco_cli.jpeg";
import jemshackhubHome from "./assets/jemshackhub_home.png";
import jemshackhubDashboard from "./assets/jemshackhub_dashboard.png";
import supportLogin from "./assets/support_login.png";
import supportDashboard from "./assets/support_dashboard.png";
import energytrackDashboard from "./assets/energytrack_dashboard.png";

const projects = [
  {
    title: "Infrastructure réseau d’entreprise sécurisée",
    type: "Projet académique — Cisco Packet Tracer",
    objective:
      "Concevoir et simuler une infrastructure réseau d’entreprise respectant les bonnes pratiques de segmentation, de disponibilité et de sécurité.",
    tech: ["Cisco Packet Tracer", "Cisco IOS", "VLAN", "STP", "LACP", "DHCP", "DNS"],
    results: [
      "Communication inter-VLAN opérationnelle",
      "Segmentation logique du réseau",
      "Disponibilité renforcée grâce à STP",
      "Infrastructure entièrement fonctionnelle",
    ],
    images: [networkTopology, ciscoCli],
    icon: Network,
  },
  {
    title: "JEMSHACKHUB — Plateforme de gestion de hackathons",
    type: "Projet académique collaboratif — Spring Boot",
    objective:
      "Gérer l’intégralité du cycle de vie d’un hackathon : création d’événements, inscriptions, équipes, jurys, notation et publication des résultats.",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Thymeleaf", "Bootstrap", "GitHub", "RGPD"],
    results: [
      "5 profils utilisateurs : administrateur, organisateur, participant, jury, visiteur",
      "Plus de 10 entités métier modélisées",
      "Classement automatique des équipes",
      "Interface responsive mobile, tablette et desktop",
    ],
    images: [jemshackhubHome, jemshackhubDashboard],
    icon: Code2,
  },
  {
    title: "Application de gestion des cours de soutien",
    type: "Projet académique — JavaFX",
    objective:
      "Développer une application complète de gestion des inscriptions, paiements et notifications pour des cours de soutien scolaire.",
    tech: ["Java 17", "JavaFX", "Maven", "JSON", "JUnit", "MVC", "Design Patterns"],
    results: [
      "Architecture MVC multicouche",
      "6 Design Patterns : Factory, Singleton, Strategy, State, Observer, Facade",
      "Authentification multi-rôles",
      "Paiements échelonnés et notifications automatiques",
    ],
    images: [supportLogin, supportDashboard],
    icon: Cpu,
  },
  {
    title: "ÉnergieTrack — Dashboard de suivi énergétique",
    type: "Projet personnel — PHP / PostgreSQL",
    objective:
      "Créer un tableau de bord de suivi énergétique avec indicateurs, coût estimé et visualisation des consommations.",
    tech: ["PHP", "PostgreSQL", "JavaScript", "Dashboard", "Reporting"],
    results: [
      "Calcul automatique de la consommation",
      "Estimation du coût énergétique",
      "Visualisation graphique des données",
      "Interface claire orientée décision",
    ],
    images: [energytrackDashboard],
    icon: Database,
  },
  {
    title: "Application Full Stack conteneurisée orientée DevOps",
    type: "Projet personnel — Docker / Kubernetes",
    objective:
      "Développer une application Full Stack conteneurisée et déployable dans un environnement proche des standards cloud actuels.",
    tech: ["React", "PHP Slim", "Docker", "Kubernetes", "CI/CD", "GitHub"],
    results: [
      "Application déployable dans un environnement conteneurisé",
      "Architecture scalable",
      "Découverte des pratiques DevOps modernes",
      "Automatisation du déploiement",
    ],
    images: [energytrackDashboard],
    icon: Cloud,
  },
];

const skills = [
  { title: "Systèmes", icon: Server, items: ["Linux", "Windows Server", "Active Directory", "Virtualisation", "Administration"] },
  { title: "Réseaux", icon: Network, items: ["VLAN", "STP", "DHCP/DNS", "Cisco IOS", "Routage"] },
  { title: "DevOps", icon: Cloud, items: ["Docker", "Kubernetes", "Git/GitHub", "CI/CD", "Automatisation"] },
  { title: "Développement", icon: Code2, items: ["Java", "Spring Boot", "PHP", "React", "SQL"] },
  { title: "Cybersécurité", icon: Lock, items: ["SecNumAcadémie", "TryHackMe", "RGPD", "Security by Design", "IAM - notions"] },
];

const stats = [
  ["24 mois", "Contrat d’apprentissage"],
  ["6 sem. / 6 sem.", "Rythme école / entreprise"],
  ["20+", "Technologies manipulées"],
  ["RSSI", "Objectif long terme"],
];

function Badge({ children }) {
  return <span className="badge">{children}</span>;
}

function SectionTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="section-title">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

function App() {
  return (
    <main>
      <header className="nav">
        <a href="#home" className="brand">
          EM<span>.</span>
        </a>
        <nav>
          <a href="#about">À propos</a>
          <a href="#skills">Compétences</a>
          <a href="#projects">Projets</a>
          <a href="#journey">Parcours</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-bg"></div>

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="pill">
            <Sparkles size={18} /> Disponible dès septembre 2026 · Mobilité nationale
          </div>

          <h1>
            Emmanuelle <br />
            MEKODJOU
          </h1>

          <p className="headline">Étudiante ingénieure à 3iL Ingénieurs</p>
          <p className="subheadline">Systèmes • Réseaux • DevOps • Cybersécurité</p>
          <p className="future">Future RSSI</p>

          <p className="intro">
            Je construis progressivement une expertise en systèmes, réseaux, cloud et DevOps afin
            d’évoluer vers des fonctions DevSecOps puis, à long terme, vers un poste de Responsable
            de la Sécurité des Systèmes d’Information.
          </p>

          <div className="hero-actions">
            <a className="btn primary" href="#projects">
              Voir mes projets <ArrowRight size={18} />
            </a>
            <a className="btn secondary" href="mailto:emmanuellemekodjou1@gmail.com">
              Me contacter <Mail size={18} />
            </a>
          </div>

          <div className="mini-info">
            <span><MapPin size={16} /> Limoges, France</span>
            <span><GraduationCap size={16} /> 3iL Ingénieurs</span>
            <span><Briefcase size={16} /> Alternance 24 mois</span>
            <span><CalendarDays size={16} /> 6 semaines / 6 semaines</span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <img src={photo} alt="Emmanuelle MEKODJOU" className="profile-photo" />

          <div className="hero-card">
            <div className="card-top">
              <ShieldCheck />
              <div>
                <strong>Recherche alternance</strong>
                <span>Systèmes · Réseaux · DevOps · Cyber</span>
              </div>
            </div>
            <div className="stat-grid">
              {stats.map(([n, l]) => (
                <div className="stat" key={l}>
                  <strong>{n}</strong>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section id="about" className="section about">
        <SectionTitle
          eyebrow="Projet professionnel"
          title="Comprendre, concevoir, sécuriser et piloter les systèmes d’information"
          subtitle="Mon objectif est d’acquérir des bases solides en systèmes, réseaux, cloud et DevOps avant d’évoluer vers le DevSecOps et la gouvernance cybersécurité."
        />

        <div className="about-grid">
          <div className="glass">
            <h3>Mon cap</h3>
            <p>
              À court terme, je recherche une alternance orientée systèmes, réseaux, cloud ou DevOps.
              À moyen terme, je souhaite intégrer la sécurité dans les infrastructures et les cycles
              de développement. À long terme, mon ambition est de devenir RSSI.
            </p>
          </div>

          <div className="glass">
            <h3>Ce que j’apporte</h3>
            <p>
              Rigueur, capacité d’apprentissage rapide, culture projet, esprit d’équipe, sens du
              service et intérêt fort pour les environnements techniques exigeants.
            </p>
          </div>

          <div className="glass">
            <h3>Formation</h3>
            <p>
              Étudiante ingénieure à 3iL Ingénieurs, après deux années de classes préparatoires.
              Certifications et apprentissage continu : Cisco, SecNumAcadémie, TryHackMe.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="section">
        <SectionTitle eyebrow="Compétences" title="Un socle technique orienté infrastructure et sécurité" />

        <div className="skills-grid">
          {skills.map((s) => {
            const Icon = s.icon;
            return (
              <article className="skill-card" key={s.title}>
                <div className="icon">
                  <Icon />
                </div>
                <h3>{s.title}</h3>
                <div className="tags">
                  {s.items.map((i) => (
                    <Badge key={i}>{i}</Badge>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="projects" className="section projects">
        <SectionTitle
          eyebrow="Projets"
          title="Réalisations majeures"
          subtitle="Des projets concrets qui montrent ma progression vers les systèmes, réseaux, DevOps et la cybersécurité."
        />

        <div className="project-list">
          {projects.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.article
                className="project-card"
                key={p.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
              >
                <div className="project-text">
                  <div className="project-icon">
                    <Icon />
                  </div>
                  <span className="project-type">
                    {String(idx + 1).padStart(2, "0")} · {p.type}
                  </span>
                  <h3>{p.title}</h3>
                  <p>{p.objective}</p>

                  <div className="tags">
                    {p.tech.map((t) => (
                      <Badge key={t}>{t}</Badge>
                    ))}
                  </div>

                  <ul>
                    {p.results.map((r) => (
                      <li key={r}>
                        <CheckCircle2 size={17} /> {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`project-media ${p.images.length === 1 ? "single" : ""}`}>
                  {p.images.map((img, i) => (
                    <img key={i} src={img} alt={`${p.title} illustration ${i + 1}`} />
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="journey" className="section journey">
        <SectionTitle eyebrow="Parcours" title="Une trajectoire progressive vers la cybersécurité" />

        <div className="timeline">
          {[
            ["Classes préparatoires", "Bases scientifiques solides, rigueur, méthode de travail."],
            ["3iL Ingénieurs", "Informatique, systèmes, réseaux, développement et cybersécurité."],
            ["Alternance visée", "Systèmes, réseaux, cloud, DevOps ou support infrastructure."],
            ["DevSecOps", "Sécurité intégrée aux infrastructures et aux cycles de développement."],
            ["RSSI", "Gouvernance, stratégie cybersécurité, gestion des risques et conformité."],
          ].map(([title, text]) => (
            <div className="timeline-item" key={title}>
              <div className="dot"></div>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="cv" className="section">
        <SectionTitle
          eyebrow="CV"
          title="Mon curriculum vitae"
          subtitle="Téléchargez mon CV ou consultez-le directement."
        />

        <div className="cv-container">
          <img
            src={cvImage}
            alt="CV Emmanuelle MEKODJOU"
            className="cv-preview"
          />

          <a
            href="/CV_Emmanuelle_MEKODJOU.pdf"
            download
            className="btn primary"
          >
            Télécharger le CV PDF
          </a>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="contact-card">
          <SectionTitle
            eyebrow="Contact"
            title="Échangeons autour d’une opportunité"
            subtitle="Contrat d’apprentissage de 24 mois · Rythme 6 semaines entreprise / 6 semaines école."
          />

          <div className="contact-links">
            <a href="mailto:emmanuellemekodjou1@gmail.com">
              <Mail /> emmanuellemekodjou1@gmail.com
            </a>

            <a href="https://github.com/emma12-M" target="_blank" rel="noreferrer">
              <Github /> GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/emmanuelle-darline-mekodjou-alternance-systeme-reseaux-securite-devops-devsecops"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin /> LinkedIn <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
