<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# LTX Studio — Agent Workflows

## Commandes de Build
```bash
npm install              # Installer les dépendances
npm run build            # Build production (next build)
npm run dev              # Dev server
npm run lint             # Linting ESLint
```

## Workflows
1. **Ajouter un modèle IA** : configurer dans l'API Replicate, créer route `src/app/api/[model]/route.ts`
2. **Ajouter une page** : créer dans `src/app/[nom]/page.tsx`
3. **Déploiement** : push git → Vercel auto-deploy

## Patterns du Projet
- API Replicate pour toute génération IA (images, vidéos)
- Pas de base de données — app stateless
- Recharts pour visualisation de métriques
- Framer Motion pour animations UI
- Composants dans `src/`
- Appels API Replicate toujours côté serveur (route handlers)
