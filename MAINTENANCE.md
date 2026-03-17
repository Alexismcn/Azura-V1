# 📋 Guide de Maintenance - AZURA Brussels Website

## 🔄 Mise à Jour des Événements

### Ajouter un nouvel événement

1. **Ouvrir** `script.js`
2. **Trouver** la section `// ========== EVENT DATA ==========`
3. **Ajouter** un nouvel objet dans le tableau `events`:

```javascript
{
    id: 4,  // ID unique (incrémenter)
    title: "Nom de la Soirée",
    date: "15 Avril 2026",
    time: "23h00 - 05h00",
    location: "Nom du Lieu",
    address: "Rue et Numéro, CP Bruxelles",
    description: "Description de la soirée...",
    djs: ["DJ 1", "DJ 2"],
    price: "€15 - €20",
    capacity: "500 personnes"
}
```

4. **Sauvegarder** et recharger le site
5. **Tester** que l'événement s'affiche et que le modal fonctionne

### Modifier un événement existant
- Trouver l'objet dans `script.js`
- Modifier les propriétés
- Sauvegarder et tester

---

## ❓ Gérer la FAQ

### Ajouter une question

1. **Ouvrir** `index.html`
2. **Trouver** la section `<!-- FAQ Section -->`
3. **Ajouter** dans `.faq-container`:

```html
<div class="faq-item">
    <button class="faq-header" onclick="toggleFaq(this)">
        <span>Votre question ici ?</span>
        <i class="fas fa-chevron-down"></i>
    </button>
    <div class="faq-content">
        <p>Votre réponse détaillée ici</p>
    </div>
</div>
```

4. **Sauvegarder** et tester
5. **Vérifier** que le toggle fonctionne

### Modifier une réponse
- Changer le texte dans `<p>` du `.faq-content`
- Les questions ne sont pas triées, attention à l'ordre

---

## 📧 Configuration Email

### Formulaire de contact

Actuellement, le formulaire utilise `mailto:` (ouvre le client email).

**Pour améliorer:**

#### Option 1: Utiliser Formspree (Gratuit)

1. Aller sur https://formspree.io
2. S'inscrire (gratuit)
3. Créer un formulaire pour votre domaine
4. Copier le code dans `index.html`:

```html
<form class="contact-form" action="https://formspree.io/f/XXXXX" method="POST">
    <input type="text" name="name" placeholder="Votre nom" required>
    <input type="email" name="email" placeholder="Votre email" required>
    <textarea name="message" placeholder="Votre message" rows="5" required></textarea>
    <button type="submit" class="btn btn-primary">Envoyer le Message</button>
</form>
```

#### Option 2: Utiliser Netlify Forms (Si déployé sur Netlify)

1. Ajouter `netlify` à votre formulaire:
```html
<form class="contact-form" netlify>
    <!-- idem -->
</form>
```

2. Allez dans les paramètres Netlify pour recueillir les messages

---

## 🎨 Personnalisation du Design

### Changer les couleurs

Dans `style.css`, modifier les variables CSS:

```css
:root {
    --primary-blue: #0A1F42;      /* Bleu principal */
    --secondary-blue: #1E3A5F;    /* Bleu secondaire */
    --accent-gold: #D4A574;       /* Doré accent */
    --accent-light: #F5E6D3;      /* Clair accent */
    --text-light: #F0F0F0;        /* Texte clair */
    --text-dark: #0A1F42;         /* Texte sombre */
}
```

### Changer les polices

1. Remplacer la police Google dans `<head>` de `index.html`
2. Mettre à jour la `font-family` dans `style.css`

### Ajuster les tailles

Modifier les `font-size` et `padding` dans `style.css`

---

## 📊 Analytics (Google Analytics)

### Ajouter le suivi

1. Créer un compte Google Analytics
2. Copier le code de suivi
3. Ajouter dans `<head>` du HTML:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

4. Accéder à https://analytics.google.com pour voir les stats

---

## 🔗 Réseaux Sociaux

### Ajouter des liens sociaux

Dans `index.html`, section `.social-links`:

```html
<a href="https://instagram.com/azurabrussels" target="_blank"><i class="fab fa-instagram"></i></a>
<a href="https://facebook.com/azurabrussels" target="_blank"><i class="fab fa-facebook"></i></a>
<!-- Ajouter d'autres réseaux au besoin -->
```

---

## 📱 Version Mobile

### Tester sur mobile

1. Ouvrir le site sur téléphone
2. Vérifier que tout est lisible
3. Tester tous les boutons
4. Vérifier les modals

### Améliorer le responsive

Si quelque chose ne s'affiche pas bien:
1. Ouvrir les outils de développement (F12)
2. Cliquer sur "Toggle Device Toolbar"
3. Tester différentes tailles d'écran
4. Ajuster CSS si nécessaire

---

## 🔒 Sécurité Basique

### À faire:
- ✅ Utiliser HTTPS (fourni par Netlify/Vercel)
- ✅ Valider les entrées du formulaire
- ✅ Ne pas stocker de données sensibles en frontend
- ✅ Mettre à jour les dépendances régulièrement

### À ne pas faire:
- ❌ Ne pas mettre de clés API en frontend
- ❌ Ne pas stocker de mots de passe
- ❌ Ne pas faire confiance au code client uniquement

---

## 📈 Optimisation Performance

### Images
- Compresser les images avant upload
- Utiliser PNG/JPG/WebP
- Taille max logo: 100KB

### CSS/JS
- Minimiser le code si possible
- Utiliser des CDN (Font Awesome est déjà en CDN)
- Éviter les script bloquants

### Caching
- Netlify/Vercel gèrent le caching automatiquement
- Voir `netlify.toml` pour les paramètres

---

## 🐛 Debugging

### Console du navigateur (F12)

1. Ouvrir les outils de développement (F12)
2. Cliquer sur "Console"
3. Chercher les messages d'erreur (rouge)
4. Cliquer sur l'erreur pour plus de détails

### Erreurs communes

**"Logo ne s'affiche pas"**
- Vérifier `Logo Azura.png` existe
- Rafraîchir le cache (Ctrl+Shift+Delete)

**"Modal ne s'ouvre pas"**
- Vérifier `script.js` est chargé
- Taper `typeof events` dans la console
- Doit afficher `"object"`

**"Styles ne s'appliquent pas"**
- Vérifier `style.css` existe
- Rafraîchir (Ctrl+F5)
- Vérifier pas de caractères spéciaux dans le CSS

---

## 📋 Checklist Maintenance Mensuelle

- [ ] Mettre à jour les événements du mois
- [ ] Vérifier que tous les liens fonctionnent
- [ ] Tester le formulaire de contact
- [ ] Vérifier les coordonnées (email, téléphone)
- [ ] Tester sur mobile
- [ ] Vérifier les metrics Google Analytics
- [ ] Répondre aux messages de contact
- [ ] Sauvegarder le code (Git/Backup)

---

## 📬 Contacter les Visiteurs

### Formulaire de contact
- Les messages arrivent via email
- Récupérer depuis votre email ou Formspree

### Email marketing (Optionnel)
- Substack pour la newsletter
- Mailchimp pour email campaigns
- Intégrer un formulaire signup

---

## 🎯 Améliorations Futures

1. **Système de réservation**
   - Intégrer Stripe pour paiement
   - Base de données pour les réservations

2. **Live Events**
   - Intégrer un live stream
   - Chat pendant les événements

3. **Galerie Photos**
   - Photos des événements passés
   - Témoignages des visiteurs

4. **Blog**
   - Articles sur les artistes
   - Actualités AZURA

5. **App Mobile**
   - PWA (Progressive Web App)
   - Notification push

---

## 📞 Support Technique

Si vous rencontrez des problèmes:

1. **Vérifier le README.md** - Réponses aux questions fréquentes
2. **Consulter DEPLOYMENT_GUIDE.md** - Guide de déploiement
3. **Googler le problème** - Stack Overflow est utile
4. **Contacter un développeur** - Pour les modifications complexes

---

**Créé avec ❤️ pour AZURA Brussels**

Besoin de modifications? Contact: info@azurabrussels.com
