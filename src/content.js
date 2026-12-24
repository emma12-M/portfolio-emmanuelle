// Tout le texte du site est ici, en français et en anglais.
// Pour corriger une phrase, modifie-la ici : rien d'autre à toucher.

export const LINKS = {
  email: "emmanuellemekodjou1@gmail.com",
  github: "https://github.com/emma12-M",
  linkedin:
    "https://www.linkedin.com/in/emmanuelle-darline-mekodjou-alternance-systeme-reseaux-securite-devops-devsecops",
  pki: "https://github.com/emma12-M/ca-interne-openssl",
  cv: "/CV_Emmanuelle_MEKODJOU.pdf",
};

export const content = {
  fr: {
    htmlTitle: "Emmanuelle Mekodjou | Étudiante ingénieure en cybersécurité",
    skip: "Aller au contenu",
    nav: { about: "À propos", projects: "Projets", skills: "Compétences", path: "Parcours", contact: "Contact" },
    lang: { label: "Langue", fr: "Français", en: "English" },
    side: {
      role: "Étudiante ingénieure, 2e année",
      school: "3IL Ingénieurs, Limoges · majeure Cybersécurité",
      mobility: "Mobile partout en France",
    },
    hero: {
      title: "Étudiante ingénieure en cybersécurité. J’aime ce qui se démontre.",
      lead:
        "Une preuve en maths, une signature qu’on peut vérifier, une chorégraphie répétée jusqu’à ce qu’elle tienne. Je cherche un stage de 5 mois à partir d’avril 2027, puis une alternance pour ma dernière année.",
      cvButton: "Télécharger mon CV (PDF)",
      mailButton: "M’écrire",
      photoAlt: "Portrait d’Emmanuelle Mekodjou",
    },
    avail: {
      title: "Ce que je cherche",
      items: [
        { k: "Stage", v: "5 mois, à partir d’avril 2027" },
        { k: "Alternance", v: "Rentrée 2027, contrat de professionnalisation, 6 semaines à l’école puis 6 semaines en entreprise" },
        { k: "Domaines", v: "Cybersécurité, cryptographie et PKI, identités et accès, systèmes et réseaux" },
      ],
    },
    about: {
      title: "À propos",
      paras: [
        "En prépa, j’ai pris goût aux mathématiques, à l’algèbre surtout, pour une raison simple : on ne vous demande pas de croire, on vous demande de démontrer. La cryptographie m’attire pour la même raison. Un secret qui tient grâce à de l’algèbre, c’est exactement le genre de chose que j’ai envie de comprendre en profondeur.",
        "Depuis 2025, je préside le club de danse VIBE’S 3IL et j’en suis la coach. Organiser les répétitions, tenir un groupe, faire progresser chacun sans perdre le collectif : ça m’a appris plus sur le travail d’équipe que n’importe quel exposé. Le handball, que je pratique en équipe depuis la prépa, va dans le même sens, mais plus discrètement.",
        "Mon cap : devenir RSSI un jour, c’est-à-dire celle qui fait le lien entre la technique, les équipes et les décisions. En attendant, j’apprends le métier par la pratique, projet après projet.",
      ],
    },
    projects: {
      title: "Projets",
      intro:
        "Des projets d’équipe et des projets personnels. Pour chacun, j’indique ce que j’ai fait moi-même.",
      role: "Mon rôle",
      stack: "Outils",
      repo: "Voir le dépôt sur GitHub",
      items: [
        {
          id: "pki",
          kind: "Projet personnel",
          title: "Une autorité de certification interne, de la racine à la révocation",
          text:
            "Sur une machine virtuelle Debian, avec OpenSSL, j’ai monté une petite infrastructure de certificats de bout en bout : une CA racine (RSA 4096), un certificat serveur signé à partir d’une demande (CSR), puis un site HTTPS testé avec curl. Sans la CA dans le magasin de confiance, la connexion échoue ; avec, elle réussit. J’ai ensuite révoqué le certificat et publié une liste de révocation (CRL).",
          role:
            "Tout le projet, étape par étape, avec une capture de preuve à chaque étape. Les clés privées ne sont pas publiées.",
          learned:
            "Ce que je retiens : la signature prouve qui a émis le certificat, pas qu’on peut encore lui faire confiance. C’est le rôle de la révocation.",
          stack: ["OpenSSL", "X.509", "CSR", "TLS", "CRL", "Debian"],
        },
        {
          id: "jems",
          kind: "Projet d’équipe, hackathon",
          title: "JEM’S, une plateforme pour organiser des hackathons",
          text:
            "Une application web où l’on crée un hackathon, invite les jurys, valide les équipes et publie les résultats. Cinq profils d’utilisateurs (administrateur, participant, organisateur, jury, visiteur) avec des droits différents.",
          role:
            "Le module Organisateur : création des hackathons, invitation des jurys, validation des équipes et des résultats, publication.",
          learned:
            "Authentification par rôles avec Spring Security (JDBC), mots de passe hachés avec BCrypt, équipe en méthode agile.",
          stack: ["Java Spring Boot", "Spring Security", "PostgreSQL", "BCrypt", "Agile"],
          imageAlt: "Page d’accueil de la plateforme JEM’S",
        },
        {
          id: "beauty",
          kind: "Projet d’équipe",
          title: "BeautyConnect, la réservation de prestations de beauté",
          text:
            "Trois profils (clients, professionnels, administrateurs). Un client réserve selon les disponibilités d’un professionnel, parcourt son catalogue (coiffure, manucure, pédicure, maquillage) et trouve les professionnels proches de lui via Google Maps.",
          role:
            "Le frontend, l’envoi des e-mails aux utilisateurs avec MailPit et le stockage des images avec Cloudinary.",
          learned: "Application Spring Boot conteneurisée avec Docker, authentification par rôles et mots de passe hachés.",
          stack: ["Spring Boot", "Spring Security", "Docker", "MailPit", "Cloudinary"],
        },
        {
          id: "k8s",
          kind: "Projet d’équipe",
          title: "Une application web conteneurisée et orchestrée sur Kubernetes",
          text:
            "Une application avec une API en PHP Slim et une interface en React.js, déployée en local sur Kubernetes avec Minikube.",
          role:
            "La conteneurisation du frontend avec Docker, puis l’orchestration sur Minikube : un service LoadBalancer pour les flux externes, un service ClusterIP pour les flux internes.",
          learned: "",
          stack: ["Docker", "Kubernetes", "Minikube", "PHP Slim", "React.js"],
        },
        {
          id: "net",
          kind: "Projet académique",
          title: "Un réseau d’entreprise segmenté et résilient",
          text:
            "Maquette d’un réseau d’entreprise cloisonné dans Cisco Packet Tracer : VLAN, agrégation de liens LACP, protection contre les boucles avec STP, DHCP et DNS. J’ai validé que les VLAN communiquent entre eux comme prévu.",
          role: "",
          learned: "",
          stack: ["Cisco Packet Tracer", "VLAN", "LACP", "STP", "DHCP", "DNS"],
          imageAlt: "Topologie du réseau d’entreprise dans Packet Tracer",
        },
      ],
    },
    skills: {
      title: "Compétences",
      intro:
        "Je classe mes compétences selon le niveau réel, pas selon l’effet que ça fait sur une page. Je peux détailler chaque ligne à l’oral.",
      groups: [
        {
          title: "Construit en projet",
          items: [
            "Java Spring Boot, API REST, PostgreSQL",
            "Spring Security (JDBC), BCrypt, authentification par rôles",
            "Docker, Kubernetes (Minikube)",
            "Autorité de certification interne avec OpenSSL",
            "Réseau d’entreprise : VLAN, LACP, STP, DHCP, DNS",
            "PHP Slim, React.js, HTML, CSS, JavaScript",
            "Python",
          ],
        },
        {
          title: "Pratiqué",
          items: [
            "Linux : Debian, Ubuntu, Kali",
            "Git, GitHub, GitLab",
            "Support IT niveau 1 et 2 (stage en banque)",
            "Entraînement sur TryHackMe",
            "Certificats HTTPS et TLS (travaux pratiques)",
            "CI/CD : cours terminé, pipelines en travaux pratiques",
          ],
        },
        {
          title: "Les bases",
          items: [
            "Active Directory, GPO, Windows Server",
            "IAM, analyse de risques, Security by Design",
            "RGPD, ISO 27001",
            "Azure (notions), AWS (premiers pas en cours de CI/CD)",
            "SIEM, EDR (notions)",
            "Shell, PowerShell (notions)",
            "Terraform (premiers pas en cours de CI/CD)",
          ],
        },
        {
          title: "Je m’y mets",
          items: [
            "Cryptographie appliquée (module du semestre 8)",
            "Cisco CCNA (préparation en cours)",
          ],
        },
      ],
      langs: "Langues : français (langue maternelle), anglais B2 en progression.",
    },
    path: {
      title: "Parcours",
      certTitle: "Certifications",
      certs: [
        "Cisco, Introduction to Cybersecurity",
        "SecNumAcadémie, MOOC de l’ANSSI",
        "Cisco CCNA : préparation en cours",
      ],
      groups: [
        { title: "Formation", key: "f", steps: [
          { when: "2023 à 2025", what: "Classes préparatoires, PREPAVOGT", note: "Mathématiques et rigueur de travail. Membre de l’équipe de handball de la filière ingénieur." },
          { when: "Depuis 2025", what: "Cycle ingénieur à 3IL, majeure Cybersécurité", note: "2e année, BAC+4. Au semestre 8 : Authentification et cryptographie appliquée." },
        ] },
        { title: "Expériences", key: "e", steps: [
          { when: "2024", what: "Stage front office et support IT, Afriland First Bank", note: "Environ 200 clients par jour, création et gestion d’environ 50 comptes, aide à l’adoption de l’application mobile, support IT niveau 1 et 2." },
          { when: "Depuis 2025", what: "Présidente et coach, club de danse VIBE’S 3IL", note: "Organisation du club, coordination des répétitions, coaching des membres." },
          { when: "2026", what: "Hôtellerie, Domaine La Klauss", note: "Protocoles qualité exigeants, en équipe, avec des délais serrés." },
        ] },
        { title: "Et ensuite", key: "n", steps: [
          { when: "Avril 2027", what: "Stage de 5 mois", note: "C’est ce que je cherche en ce moment." },
          { when: "Rentrée 2027", what: "Alternance en dernière année", note: "Contrat de professionnalisation, 6 semaines à l’école, 6 semaines en entreprise." },
        ] },
      ],
    },
    contact: {
      title: "Parlons-en",
      text:
        "Vous recrutez pour un stage ou une alternance en cybersécurité, ou vous voulez simplement échanger ? Écrivez-moi, je réponds vite.",
      mail: "Écrire par e-mail",
      github: "GitHub",
      linkedin: "LinkedIn",
      cv: "CV en PDF",
    },
    footer: "Emmanuelle Mekodjou, 2026",
  },
  en: {
    htmlTitle: "Emmanuelle Mekodjou | Cybersecurity engineering student",
    skip: "Skip to content",
    nav: { about: "About", projects: "Projects", skills: "Skills", path: "Path", contact: "Contact" },
    lang: { label: "Language", fr: "Français", en: "English" },
    side: {
      role: "Engineering student, 2nd year",
      school: "3IL Ingénieurs, Limoges, France · Cybersecurity major",
      mobility: "Available anywhere in France",
    },
    hero: {
      title: "Engineering student in cybersecurity. I like things that can be proven.",
      lead:
        "A maths proof, a signature anyone can verify, a choreography rehearsed until it holds. I am looking for a 5-month internship starting in April 2027, then a work-study contract for my final year.",
      cvButton: "Download my CV (PDF)",
      mailButton: "Write to me",
      photoAlt: "Portrait of Emmanuelle Mekodjou",
    },
    avail: {
      title: "What I am looking for",
      items: [
        { k: "Internship", v: "5 months, starting April 2027" },
        { k: "Work-study", v: "From September 2027, professionalisation contract, 6 weeks at school then 6 weeks at the company" },
        { k: "Fields", v: "Cybersecurity, cryptography and PKI, identity and access, systems and networks" },
      ],
    },
    about: {
      title: "About",
      paras: [
        "In preparatory classes I fell for mathematics, algebra most of all, for a simple reason: nobody asks you to believe, they ask you to prove. Cryptography pulls me in for the same reason. A secret that holds because of algebra is exactly the kind of thing I want to understand deeply.",
        "Since 2025 I have been president and coach of the VIBE’S 3IL dance club. Organising rehearsals, holding a group together, helping everyone improve without losing the collective: it taught me more about teamwork than any presentation. Handball, which I have played in a team since prep school, points the same way, just more quietly.",
        "My goal: to become a CISO one day, the person who links technology, teams and decisions. Until then, I learn the job by doing it, project after project.",
      ],
    },
    projects: {
      title: "Projects",
      intro: "Team projects and personal projects. For each one, I say what I did myself.",
      role: "My part",
      stack: "Tools",
      repo: "See the repository on GitHub",
      items: [
        {
          id: "pki",
          kind: "Personal project",
          title: "An internal certificate authority, from root to revocation",
          text:
            "On a Debian virtual machine, with OpenSSL, I built a small certificate infrastructure end to end: a root CA (RSA 4096), a server certificate signed from a request (CSR), then an HTTPS site tested with curl. Without the CA in the trust store the connection fails; with it, it succeeds. I then revoked the certificate and published a revocation list (CRL).",
          role:
            "The whole project, step by step, with a proof screenshot at each step. Private keys are not published.",
          learned:
            "What I take away: the signature proves who issued the certificate, not that it can still be trusted. That is what revocation is for.",
          stack: ["OpenSSL", "X.509", "CSR", "TLS", "CRL", "Debian"],
        },
        {
          id: "jems",
          kind: "Team project, hackathon",
          title: "JEM’S, a platform to run hackathons",
          text:
            "A web application to create a hackathon, invite jury members, validate teams and publish results. Five user profiles (administrator, participant, organiser, jury, visitor) with different permissions.",
          role:
            "The Organiser module: creating hackathons, inviting juries, validating teams and results, publishing.",
          learned:
            "Role-based authentication with Spring Security (JDBC), passwords hashed with BCrypt, team working in an agile method.",
          stack: ["Java Spring Boot", "Spring Security", "PostgreSQL", "BCrypt", "Agile"],
          imageAlt: "Home page of the JEM’S platform",
        },
        {
          id: "beauty",
          kind: "Team project",
          title: "BeautyConnect, booking beauty services",
          text:
            "Three profiles (customers, professionals, administrators). A customer books according to a professional’s availability, browses their catalogue (hairdressing, manicure, pedicure, make-up) and finds nearby professionals through Google Maps.",
          role:
            "The frontend, sending e-mails to users with MailPit and storing images with Cloudinary.",
          learned: "A Spring Boot application containerised with Docker, with role-based authentication and hashed passwords.",
          stack: ["Spring Boot", "Spring Security", "Docker", "MailPit", "Cloudinary"],
        },
        {
          id: "k8s",
          kind: "Team project",
          title: "A web application containerised and orchestrated on Kubernetes",
          text:
            "An application with a PHP Slim API and a React.js interface, deployed locally on Kubernetes with Minikube.",
          role:
            "Containerising the frontend with Docker, then orchestrating it on Minikube: a LoadBalancer service for external traffic, a ClusterIP service for internal traffic.",
          learned: "",
          stack: ["Docker", "Kubernetes", "Minikube", "PHP Slim", "React.js"],
        },
        {
          id: "net",
          kind: "Academic project",
          title: "A segmented, resilient enterprise network",
          text:
            "A model of a partitioned enterprise network in Cisco Packet Tracer: VLANs, LACP link aggregation, loop protection with STP, DHCP and DNS. I checked that the VLANs talk to each other as intended.",
          role: "",
          learned: "",
          stack: ["Cisco Packet Tracer", "VLAN", "LACP", "STP", "DHCP", "DNS"],
          imageAlt: "Enterprise network topology in Packet Tracer",
        },
      ],
    },
    skills: {
      title: "Skills",
      intro:
        "I sort my skills by real level, not by how good they look on a page. I can go into detail on any line out loud.",
      groups: [
        {
          title: "Built in a project",
          items: [
            "Java Spring Boot, REST APIs, PostgreSQL",
            "Spring Security (JDBC), BCrypt, role-based authentication",
            "Docker, Kubernetes (Minikube)",
            "Internal certificate authority with OpenSSL",
            "Enterprise network: VLAN, LACP, STP, DHCP, DNS",
            "PHP Slim, React.js, HTML, CSS, JavaScript",
            "Python",
          ],
        },
        {
          title: "Practised",
          items: [
            "Linux: Debian, Ubuntu, Kali",
            "Git, GitHub, GitLab",
            "IT support level 1 and 2 (bank internship)",
            "Training on TryHackMe",
            "HTTPS and TLS certificates (lab work)",
            "CI/CD: course completed, pipelines in lab work",
          ],
        },
        {
          title: "The basics",
          items: [
            "Active Directory, GPO, Windows Server",
            "IAM, risk analysis, Security by Design",
            "GDPR, ISO 27001",
            "Azure (introductory), AWS (first steps in the CI/CD course)",
            "SIEM, EDR (introductory)",
            "Shell, PowerShell (introductory)",
            "Terraform (first steps in the CI/CD course)",
          ],
        },
        {
          title: "Getting started",
          items: [
            "Applied cryptography (semester 8 module)",
            "Cisco CCNA (preparing)",
          ],
        },
      ],
      langs: "Languages: French (native), English B2 and improving.",
    },
    path: {
      title: "Path",
      certTitle: "Certifications",
      certs: [
        "Cisco, Introduction to Cybersecurity",
        "SecNumAcadémie, ANSSI MOOC",
        "Cisco CCNA: preparation in progress",
      ],
      groups: [
        { title: "Education", key: "f", steps: [
          { when: "2023 to 2025", what: "Preparatory classes, PREPAVOGT", note: "Mathematics and discipline in how I work. Member of the engineering track’s handball team." },
          { when: "Since 2025", what: "Engineering degree at 3IL, Cybersecurity major", note: "2nd year, BAC+4. In semester 8: Authentication and applied cryptography." },
        ] },
        { title: "Experience", key: "e", steps: [
          { when: "2024", what: "Front office and IT support internship, Afriland First Bank", note: "About 200 customers a day, creating and managing about 50 accounts, helping customers adopt the mobile app, IT support level 1 and 2." },
          { when: "Since 2025", what: "President and coach, VIBE’S 3IL dance club", note: "Running the club, coordinating rehearsals, coaching members." },
          { when: "2026", what: "Hospitality, Domaine La Klauss", note: "Demanding quality protocols, in a team, under tight deadlines." },
        ] },
        { title: "Next", key: "n", steps: [
          { when: "April 2027", what: "5-month internship", note: "This is what I am looking for right now." },
          { when: "September 2027", what: "Work-study for my final year", note: "Professionalisation contract, 6 weeks at school, 6 weeks at the company." },
        ] },
      ],
    },
    contact: {
      title: "Let’s talk",
      text:
        "Are you hiring for a cybersecurity internship or work-study position, or just want to chat? Write to me, I reply quickly.",
      mail: "Send an e-mail",
      github: "GitHub",
      linkedin: "LinkedIn",
      cv: "CV as PDF",
    },
    footer: "Emmanuelle Mekodjou, 2026",
  },
};
