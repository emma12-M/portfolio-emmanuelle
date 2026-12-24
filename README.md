# Portfolio d'Emmanuelle Mekodjou

Mon portfolio : qui je suis, ce que j'ai construit, et ce que je cherche.

Je suis étudiante ingénieure en cybersécurité à 3IL Ingénieurs (Limoges).
Je cherche un **stage de 5 mois à partir d'avril 2027**, puis une **alternance en contrat de professionnalisation à la rentrée 2027** (6 semaines à l'école, 6 semaines en entreprise).

Le site est en français et en anglais (bouton FR / EN dans la colonne de gauche).

## Ce qu'on y trouve

- **Projets** : une autorité de certification interne avec OpenSSL, JEM'S, BeautyConnect, une application déployée sur Kubernetes (Minikube) et un réseau d'entreprise sous Packet Tracer. Pour chacun, je dis ce que j'ai fait moi-même.
- **Compétences** classées par niveau réel : construit en projet, pratiqué, les bases, je m'y mets.
- **Parcours** sous forme de chronologie, avec les certifications.
- **CV** téléchargeable en PDF.

## Faire tourner le site chez soi

Il faut [Node.js](https://nodejs.org) 20 ou plus.

```bash
npm install
npm run dev      # le site s'ouvre sur http://localhost:5173
npm run build    # génère le dossier dist/
```

## Où modifier quoi

| Je veux changer | Je modifie |
| --- | --- |
| Un texte, en français ou en anglais | `src/content.js` |
| Mes liens (e-mail, GitHub, LinkedIn, CV) | `LINKS` en haut de `src/content.js` |
| Les couleurs et les polices | variables au début de `src/styles.css` |
| Mon CV téléchargeable | remplacer `public/CV_Emmanuelle_MEKODJOU.pdf` (même nom) |
| Ma photo | remplacer `src/assets/photo.jpg` (portrait, format 4:5) |

## Technique

React 19 et Vite 7, sans autre dépendance. Pas de framework CSS : un seul fichier de styles.
Le site est hébergé sur Vercel et se redéploie à chaque push sur la branche principale.
Polices : Bricolage Grotesque et Source Serif 4 (Google Fonts).

## Contact

- GitHub : [emma12-M](https://github.com/emma12-M)
- LinkedIn : [Emmanuelle Mekodjou](https://www.linkedin.com/in/emmanuelle-darline-mekodjou-alternance-systeme-reseaux-securite-devops-devsecops)
