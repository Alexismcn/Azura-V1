# 💡 Quick Tips - AZURA Brussels Website

Des solutions rapides pour les tâches courantes.

## 🎯 Je veux...

### Tester le site avant de le déployer
```bash
# Mac/Linux
bash serve.sh

# Windows
serve.bat
```
Puis ouvrir: http://localhost:8000

### Déployer en 2 minutes (Recommandé: Netlify)
1. Aller sur netlify.com
2. Créer un compte (gratuit)
3. Drag-drop votre dossier `AZURA - Website`
4. C'est en ligne! 🎉

### Ajouter un nouvel événement
**Fichier:** `script.js` à la ligne ~6

Chercher: `const events = [`

Ajouter avant le `];`:
```javascript
{
    id: 4,
    title: "Votre Soirée",
    date: "15 Avril 2026",
    time: "23h00 - 05h00",
    location: "Nom du Club",
    address: "Rue, Code Postal Bruxelles",
    description: "Description utile...",
    djs: ["DJ 1", "DJ 2"],
    price: "€15 - €20",
    capacity: "500 personnes"
}
```

### Changer ma couleur principale de bleu à autre chose
**Fichier:** `style.css` à la ligne 3

Changer:
```css
--primary-blue: #0A1F42;
```

Exemples de couleurs:
- Bleu marine: `#001a4d`
- Bleu foncé: `#003d82`
- Violet: `#2d1b4e`
- Noir: `#000000`

### Ajouter une question FAQ
**Fichier:** `index.html` à la section FAQ

Chercher: `<!-- FAQ Section -->`

Ajouter dans `.faq-container`:
```html
<div class="faq-item">
    <button class="faq-header" onclick="toggleFaq(this)">
        <span>Votre question ?</span>
        <i class="fas fa-chevron-down"></i>
    </button>
    <div class="faq-content">
        <p>Votre réponse détaillée ici</p>
    </div>
</div>
```

### Changer mon email
**Fichiers:**
- `index.html` (2 endroits)
- `script.js` (dans `handleBooking()`)

Chercher & remplacer: `info@azurabrussels.com`

Par votre email: `votre.email@gmail.com`

### Ajouter un lien réseaux social
**Fichier:** `index.html` à la section ".social-links"

Ajouter:
```html
<a href="https://votre-url" target="_blank" title="NomRéseau">
    <i class="fab fa-nom-reseau"></i>
</a>
```

Icônes Font Awesome disponibles:
- Instagram: `fa-instagram`
- Facebook: `fa-facebook`
- Twitter: `fa-twitter`
- TikTok: `fa-tiktok`
- YouTube: `fa-youtube`
- Snapchat: `fa-snapchat`

### Obtenir un domaine personnalisé
1. Acheter un domaine:
   - godaddy.com
   - namecheap.com
   - ovh.com
   - domain.com

2. Configurer DNS (voir: DEPLOYMENT_GUIDE.md)

Domaines recommandés:
- azurabrussels.com
- azura.be
- azura-events.be

### Intégrer Google Analytics
1. Créer un compte: analytics.google.com
2. Copier le code de suivi
3. Ajouter dans le `<head>` de index.html

### Ajouter WhatsApp button
**Ajouter au formulaire contact:**

```html
<a href="https://wa.me/32498765432?text=Hello%20AZURA" 
   target="_blank" class="btn btn-secondary">
    <i class="fab fa-whatsapp"></i> Message WhatsApp
</a>
```

Remplacer: `32498765432` par votre numéro

### Changer le nombre d'événements visibles
**Fichier:** `style.css` à `.events-grid`

Chercher:
```css
grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
```

Pour 3 colonnes:
```css
grid-template-columns: repeat(3, 1fr);
```

### Faire une redirection HTTP → HTTPS
**Fichier:** `.htaccess`

Déjà configuré ! ✅

Ou ajouter dans votre serveur (Netlify/Vercel): Automatique ✅

---

## 🔧 Configuration Avancée

### Ajouter PWA (Progressive Web App)
- Fichier `manifest.json` ✅ (déjà présent)
- Manifest déjà configuré pour PWA

Ajouter service worker (optionnel pour offline):

**Créer: `sw.js`**
```javascript
self.addEventListener('install', (event) => {
    event.waitUntil(caches.open('v1').then((cache) => {
        return cache.addAll([
            '/',
            '/index.html',
            '/style.css',
            '/script.js'
        ]);
    }));
});
```

Activer dans `script.js`:
```javascript
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js');
}
```

### Ajouter formulaire avec Formspree
1. Aller sur https://formspree.io
2. Créer un formulaire
3. Copier l'action du formulaire
4. Remplacer dans `index.html`

### Minifier CSS/JS (Optionnel)
- CSS: https://www.minifycode.com/css-minifier/
- JS: https://www.minifycode.com/javascript-minifier/

---

## 📊 Métriques Importantes

### Tester la performance
- Google PageSpeed Insights: pagespeed.web.dev
- GTmetrix: gtmetrix.com
- WebPageTest: webpagetest.org

### Target Scores
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 100

---

## 🎓 Ressources Utiles

| Outil | Lien |
|------|------|
| **Netlify** | https://netlify.com |
| **Vercel** | https://vercel.com |
| **GitHub Pages** | https://pages.github.com |
| **Font Awesome** | https://fontawesome.com |
| **Google Fonts** | https://fonts.google.com |
| **Color Picker** | https://htmlcolorcodes.com |

---

## ❌ Erreurs Courantes & Solutions

### "Logo ne s'affiche pas"
```
❌ image not found: Logoa zura.png
✅ Renommer en: Logo Azura.png (exactement)
```

### "Styles cassés après déploiement"
```
❌ CSS not loaded
✅ Vider cache: Ctrl+Shift+Delete
✅ Vérifier style.css au même niveau
```

### "Modal ne s'ouvre pas"
```
❌ script is not loaded
✅ Ouvrir console (F12)
✅ Vérifier script.js est présent
```

### "Formulaire ne fonctionne pas"
```
❌ mailto doesn't work
✅ Alternative: Utiliser Formspree
✅ Ou changer email en: votre.email@gmail.com
```

---

## 🚀 Checklist Lancement

- [ ] Tous les fichiers uploadés
- [ ] Logo s'affiche
- [ ] Événements corrects
- [ ] Email correct
- [ ] Domaine configuré (optionnel)
- [ ] HTTPS activé
- [ ] Testé sur mobile
- [ ] Analytics installé (optionnel)
- [ ] Liens sociaux corrects

---

**Questions rapides ?** Consultez README.md ou DEPLOYMENT_GUIDE.md

**Créé avec ❤️ pour AZURA Brussels**
