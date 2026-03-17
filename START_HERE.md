# 🚀 AZURA Brussels - Guide de Démarrage Rapide

Bienvenue ! Ce guide vous aidera à mettre en ligne votre site AZURA Brussels en 5 minutes.

## 📦 Fichiers Inclus

```
AZURA - Website/
├── index.html              # Page principale (ne pas renommer)
├── style.css              # Styles CSS
├── script.js              # Logique JavaScript
├── Logo Azura.png         # Logo (NE PAS RENOMMER)
├── README.md              # Documentation complète
├── DEPLOYMENT_GUIDE.md    # Guide de déploiement détaillé
├── MAINTENANCE.md         # Guide de maintenance
├── serve.sh               # Script pour tester localement (Mac/Linux)
├── serve.bat              # Script pour tester localement (Windows)
├── netlify.toml           # Configuration Netlify
├── vercel.json            # Configuration Vercel
├── package.json           # Infos du projet
└── .gitignore             # Fichiers à ignorer
```

## ⚡ 3 Étapes Pour le Déploiement

### 1️⃣ Tester en Local (Optionnel mais Recommandé)

**Sur Mac/Linux:**
```bash
bash serve.sh
```

**Sur Windows:**
```bash
serve.bat
```

Puis ouvrir: http://localhost:8000

### 2️⃣ Choisir une Plateforme

**Recommandé:** Netlify (Le plus facile)
- Pas de compte GitHub nécessaire
- Drag & drop pour déployer
- HTTPS gratuit
- Domaine gratuit

**Alternative:** GitHub Pages (Gratuit aussi)
- Nécessite un compte GitHub
- Déploiement automatique
- Moins de configuration

**Alternative:** Vercel (Très rapide)
- Basé sur GitHub/GitLab
- Performance optimale
- Très simple

### 3️⃣ Déployer en 2 Clics

**Pour Netlify:**
1. Aller sur https://netlify.com
2. Créer un compte (gratuit)
3. Cliquer "Add new site" → "Deploy manually"
4. Drag-drop le dossier `AZURA - Website`
5. **Voilà ! Votre site est en ligne !**

👉 Voir `DEPLOYMENT_GUIDE.md` pour les instructions complètes

## 🎨 Personnaliser Votre Site

### Logo
- Placer dans: `Logo Azura.png` ✅ (Déjà fait)
- Format: PNG, JPG ou SVG
- Taille: ~50x50px

### Événements
- Modifier dans: `script.js`
- Section: `const events = [...]`
- Ajouter/supprimer des dates

### Couleurs
- Modifier dans: `style.css`
- Variables CSS au début du fichier
- Thème "Côte d'Azur" par défaut

### Textes
- Modifier dans: `index.html`
- Tous les textes sont en français
- Facile à changer

### Email pour les Réservations
- Avant: `info@azurabrussels.com`
- À remplacer par votre email

## 🔍 Vérifier Avant De Mettre En Ligne

- ✅ Logo s'affiche correctement
- ✅ Tous les boutons fonctionnent
- ✅ Les modals s'ouvrent/ferment
- ✅ La FAQ se déplie
- ✅ Le formulaire de contact fonctionne
- ✅ Le site est responsive (tester sur mobile)
- ✅ Les événements affichent les bonnes dates

## 📚 Documentation Incluse

| Fichier | Contenu |
|---------|---------|
| **README.md** | Documentation complète du projet |
| **DEPLOYMENT_GUIDE.md** | Instructions de déploiement détaillées |
| **MAINTENANCE.md** | Gérer & maintenir le site |
| **Ce fichier** | Guide de démarrage rapide |

## 🆘 Aide Rapide

### "Je ne sais pas par où commencer"
→ Voir `DEPLOYMENT_GUIDE.md` section "Déploiement Rapide"

### "Le logo ne s'affiche pas"
→ Vérifier que c'est `Logo Azura.png` (exactement cette orthographe)

### "Je veux changer les couleurs"
→ Voir `style.css` lignes 1-10 (variables CSS)

### "Comment ajouter un événement ?"
→ Voir `MAINTENANCE.md` section "Ajouter un nouvel événement"

### "Comment changer mon email ?"
→ Index.html, chercher `info@azurabrussels.com` et remplacer

## 🎯 Prochaines Étapes

1. **Testez en local** (optionnel)
   ```bash
   bash serve.sh  # ou serve.bat sur Windows
   ```

2. **Déployez sur Netlify**
   - 2 minutes pour mettre en ligne
   - Gratuit et sans configuration

3. **Configurez votre domaine**
   - Acheter un domaine (Godaddy, Namecheap, etc.)
   - Configurer les DNS (instructions sur Netlify)

4. **Partagez sur les réseaux**
   - Ajouter le lien en bio Instagram
   - Promouvoir sur Facebook
   - Envoyer à vos clients

## 📞 Questions ?

Tous les détails sont dans les fichiers:
- **Questions générales?** → `README.md`
- **Comment déployer?** → `DEPLOYMENT_GUIDE.md`
- **Gérer le site?** → `MAINTENANCE.md`

---

## 🎉 Vous Êtes Prêt !

Suivez les 3 étapes ci-dessus et votre site sera en ligne en quelques minutes !

**Besoin d'aide ?** Contact: info@azurabrussels.com

---

**✨ Créé avec passion pour AZURA Brussels**
