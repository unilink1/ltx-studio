# LTX Studio

## Description
Studio de création de contenu vidéo/image alimenté par IA. Interface de génération et d'édition de médias avec API Replicate pour les modèles IA.

## Stack Technique
- **Framework** : Next.js 16 (App Router, React 19)
- **Langage** : TypeScript
- **UI** : Tailwind CSS 4, Framer Motion, Lucide icons
- **IA** : Replicate (modèles de génération)
- **Graphiques** : Recharts
- **Linting** : ESLint 9

## Connexions
- REPLICATE (API de génération IA — images/vidéos)

## Conventions de Code
- App Router Next.js 16
- API routes dans `src/app/api/`
- Composants dans `src/`
- Build : `next build`
- Pas de base de données — stateless ou stockage côté Replicate

## Règles Métier
- Génération de contenu via modèles Replicate
- Interface studio de création
- Dashboard de suivi avec Recharts
- Animations Framer Motion

@AGENTS.md
