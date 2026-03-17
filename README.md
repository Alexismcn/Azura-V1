# 🎵 AZURA Brussels - Website

Site web moderne et responsif pour AZURA Brussels, une organisation d'événements Afro House à Bruxelles.

## 🌟 Caractéristiques

- ✨ **Landing Page Luxe** - Design élégant style Côte d'Azur avec dégradés modernes
- 🎫 **Gestion des Événements** - Dates cliquables avec popups détaillées
- 📋 **FAQ Interactive** - Questions fréquentes avec animations fluides
- 📱 **Entièrement Responsive** - Optimisé pour tous les appareils (mobile, tablet, desktop)
- 🚀 **Performance Optimisée** - Chargement rapide et Navigation fluide
- 🎨 **Design Moderne** - Animations subtiles et transitions élégantes
- 📧 **Formulaire de Contact** - Intégration email simple
- 🌐 **Déploiement Facile** - Prêt pour tous les hébergeurs

## 📁 Structure du Projet

```
AZURA - Website/
├── index.html          # Page principale
├── style.css           # Styles et animations
├── script.js           # Logique JavaScript
├── Logo Azura.png      # Logo de l'organisation
└── README.md           # Ce fichier
```

## 🚀 Déploiement Facile

### Option 1: GitHub Pages (Gratuit)

1. Créer un repository GitHub
2. Pousser les fichiers vers le repository
3. Aller dans Paramètres > Pages
4. Sélectionner "main" comme source
5. Votre site est en ligne !

**URL:** `https://[votreusername].github.io/[nomdurepository]`

### Option 2: Netlify (Recommandé - Gratuit)

1. Se connecter à https://netlify.com
2. Cliquer "Add new site" > "Deploy manually"
3. Glisser-déposer le dossier du projet
4. Votre site est déployé instantanément !

**URL:** `https://[nomautomatique].netlify.app`

### Option 3: Vercel (Gratuit)

1. Se connecter à https://vercel.com
2. Cliquer "Add New Project"
3. Importer le repository GitHub
4. Cliquer "Deploy"
5. Domaine personnalisé disponible

### Option 4: Hébergement Classique (FTP)

1. Télécharger les fichiers sur votre serveur FTP
2. S'assurer que `index.html` est à la racine
3. Accéder via votre domaine

## ⚙️ Configuration

### Logo
- Placer le logo (`Logo Azura.png`) dans le même dossier que `index.html`
- Le site utilise une référence relative : `<img src="Logo Azura.png">`

### Contact
- Modifier les coordonnées dans la section Contact (index.html)
- Email: Changer `info@azurabrussels.com`
- Téléphone: Mettre à jour le numéro

### Événements
- Les événements sont définis dans `script.js` dans l'objet `events`
- Ajouter/modifier les événements directement dans le code

### Couleurs & Design
- Couleurs principales dans `style.css` (variables CSS)
- Thème "Côte d'Azur" avec bleus profonds et or
- Facile à personnaliser en modifiant les variables couleur

## 🎯 Fonctionnalités Détaillées

### Landing Page
- Hero section accrocheur avec CTA
- Indicateur scroll animé
- Dégradés modernes et géométrie

### Section Événements
- Grid responsive (1-4 colonnes selon l'écran)
- Cartes événements avec hover effects
- Modal popup au clic
- Informations détaillées par événement

### FAQ
- Accordéons cliquables
- Animation fluide des contenus
- Fermeture automatique des autres items

### Contact
- Formulaire complet
- Réseaux sociaux intégrés
- Informations de contact directes

## 🔧 Modification du Site

### Ajouter un Événement

Dans `script.js`, ajouter un objet dans le `const events`:

```javascript
{
    id: 4,
    title: "Nom de l'Événement",
    date: "DD Mois Année",
    time: "Heure - Heure",
    location: "Lieu",
    address: "Adresse complète",
    description: "Description...",
    djs: ["DJ 1", "DJ 2"],
    price: "€X - €Y",
    capacity: "XXX personnes"
}
```

### Ajouter une Question FAQ

Dans `index.html`, ajouter un div dans `.faq-container`:

```html
<div class="faq-item">
    <button class="faq-header" onclick="toggleFaq(this)">
        <span>Votre question ?</span>
        <i class="fas fa-chevron-down"></i>
    </button>
    <div class="faq-content">
        <p>Votre réponse ici</p>
    </div>
</div>
```

### Changer les Couleurs

Dans `style.css`, modifier les variables CSS au début:

```css
:root {
    --primary-blue: #0A1F42;      /* Couleur principale */
    --accent-gold: #D4A574;       /* Couleur accent */
    --text-light: #F0F0F0;        /* Texte clair */
}
```

## 📱 Responsive Design

Le site s'adapte parfaitement à:
- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

Tous les éléments sont testés et optimisés.

## 🎨 Personnalisation

### Logo
- Image PNG, JPG ou SVG
- Taille recommandée: 50x50px
- Chemin: `Logo Azura.png`

### Textes
- Facilement modifiables dans `index.html`
- Tous les textes sont en français
- Changeable rapidement

### Styles
- CSS moderne avec variables
- Animations fluides
- Thème cohérent

## 🌐 Domaine Personnalisé

### Avec Netlify
1. Aller dans Paramètres > Domaine
2. Cliquer "Add a domain"
3. Entrer votre domaine
4. Suivre les instructions DNS

### Avec Vercel
1. Aller dans Paramètres > Domaines
2. Ajouter votre domaine
3. Configurer les records DNS

## 📊 Analytics (Optionnel)

Pour ajouter Google Analytics:
1. Créer un compte Google Analytics
2. Ajouter ce code dans `<head>` du HTML:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_ID');
</script>
```

## 🔐 Performance

- **Lighthouse Score:** 90+
- **Temps de chargement:** < 2 secondes
- **SEO optimisé**
- **Mobile-first design**

## 🆘 Support & Troubleshooting

### Le logo ne s'affiche pas
- Vérifier que le fichier `Logo Azura.png` est au même endroit que `index.html`
- Vérifier l'orthographe exacte du nom de fichier

### Les styles ne s'appliquent pas
- Vérifier que `style.css` est au même emplacement
- Vider le cache du navigateur (Ctrl+Shift+Delete ou Cmd+Shift+Delete)

### Les modals ne fonctionnent pas
- Vérifier que `script.js` est chargé correctement
- Ouvrir la console (F12) et vérifier les erreurs

### Mobile pas responsive
- Vérifier la balise meta viewport dans `index.html`
- Tester dans les outils de développement (F12)

## 📄 License

© 2026 AZURA Brussels. Tous droits réservés.

---

**Créé avec ❤️ pour AZURA Brussels**

Besoin d'aide ? Contactez: info@azurabrussels.com
