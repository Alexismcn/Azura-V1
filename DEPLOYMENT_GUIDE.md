# 🚀 Guide de Déploiement - AZURA Brussels Website

Guide complet pour déployer votre site AZURA Brussels en quelques minutes !

## 📋 Pré-requis

Avant de commencer, assurez-vous que vous avez:
- ✅ Tous les fichiers du projet dans votre dossier `AZURA - Website`
- ✅ Le logo `Logo Azura.png` au même emplacement
- ✅ Une connexion internet
- ✅ Un compte sur au moins l'une des plateformes ci-dessous

---

## 🎯 Déploiement Rapide (5 minutes)

### **OPTION 1: Netlify (RECOMMANDÉ - Le plus facile) ⭐⭐⭐⭐⭐**

Netlify est la plateforme recommandée pour ce projet - déploiement instantané !

#### Étapes:

1. **Créer un dossier zip**
   - Compresser le dossier `AZURA - Website` en `.zip`
   - Garder la structure: tous les fichiers au même niveau

2. **Aller sur Netlify**
   - Visiter https://netlify.com
   - Cliquer "Sign up" (créer un compte gratuit)
   - Confirmer par email

3. **Déploier le site**
   - Cliquer "Add new site" → "Deploy manually"
   - Glisser-déposer votre dossier ZIP dans la zone
   - **C'est tout ! Votre site est en live !**

4. **Obtenir une URL**
   - Netlify génère automatiquement: `https://xxxx.netlify.app`
   - Visible après quelques secondes

5. **Domaine personnalisé (Optionnel)**
   - Dans les paramètres du site
   - Cliquer "Domain settings"
   - Ajouter votre domaine ou utiliser un sous-domaine Netlify

#### Avantages Netlify:
- ✅ Gratuit
- ✅ Zéro configuration
- ✅ HTTPS automatique
- ✅ CDN global
- ✅ Support du domaine personnalisé gratuit

---

### **OPTION 2: GitHub Pages + Actions (Facile) ⭐⭐⭐⭐**

Déployer via GitHub avec un domaine gratuit.

#### Étapes:

1. **Créer un repository GitHub**
   - Visiter https://github.com/new
   - Nom: `azura-brussels` (ou votre choix)
   - Cocher "Add a README file"
   - Cliquer "Create repository"

2. **Uploader les fichiers**
   - Cliquer "Add file" → "Upload files"
   - Drag-drop tous vos fichiers
   - Important: `index.html` doit être à la racine
   - Cliquer "Commit changes"

3. **Activer GitHub Pages**
   - Aller dans "Settings"
   - Scroll vers "Pages" (sur la gauche)
   - Source: Sélectionner "main" branch
   - Cliquer "Save"

4. **Attendre le déploiement**
   - GitHub génère votre URL: `https://votreusername.github.io/azura-brussels`
   - Visible après 1-2 minutes

#### Domaine personnalisé:
1. Dans "Pages" → "Custom domain"
2. Entrer votre domaine
3. Configurer DNS chez votre registraire

---

### **OPTION 3: Vercel (Très facile) ⭐⭐⭐⭐⭐**

Plateforme moderne et très performante.

#### Étapes:

1. **S'inscrire sur Vercel**
   - Visiter https://vercel.com
   - Cliquer "Sign up"
   - Utiliser votre compte GitHub/GitLab/Bitbucket

2. **Créer un repository GitHub d'abord**
   - Suivre l'OPTION 2 étapes 1-2

3. **Importer sur Vercel**
   - Cliquer "Add New Project"
   - Importer votre repository GitHub
   - Cliquer "Deploy"

4. **C'est terminé !**
   - URL auto-générée: `https://xxxxx.vercel.app`
   - Domaine personnalisé gratuit via paramètres

---

### **OPTION 4: Hébergement Classique (FTP) ⭐⭐⭐**

Pour les hébergeurs traditionnels (OVH, Bluehost, etc.)

#### Étapes:

1. **Se connecter au FTP**
   - Ouvrir FileZilla ou autre client FTP
   - Identifiants fournis par votre hébergeur
   - Se connecter

2. **Uploader les fichiers**
   - Naviguer vers le dossier `public_html` ou `www`
   - Uploader TOUS les fichiers
   - **Important**: `index.html` doit être à la racine

3. **Vérifier le site**
   - Visiter votre domaine dans le navigateur
   - Attendre quelques minutes (cache DNS)

#### Troubleshooting FTP:
- Fichiers corrompus? → Uploader en mode "Binaire"
- Permissions? → Fichiers: 644, Dossiers: 755
- Logo ne s'affiche pas? → Vérifier le nom exact du fichier

---

## 🔧 Après le Déploiement

### Tester le site

- [ ] Tous les boutons fonctionnent
- [ ] Les modals s'ouvrent au clic
- [ ] La FAQ se déploie correctement
- [ ] Le formulaire envoie un email
- [ ] Le logo s'affiche
- [ ] Le site est responsive (tester sur mobile)

### Configurer le domaine

1. **Acheter un domaine**
   - Godaddy, Namecheap, OVH, etc.
   - Domaine recommandé: `azurabrussels.com` ou `azura.be`

2. **Configurer les DNS**
   - Voir la documentation de votre plateforme (Netlify/Vercel/etc)
   - Ajouter les records DNS en CNAME ou A
   - Attendre 24h pour la propagation

### Optimisations post-déploiement

1. **Mettre à jour les coordonnées**
   - Email: `info@azurabrussels.com`
   - Téléphone: `+32 498 765 432`
   - Réseaux sociaux

2. **Ajouter des événements réels**
   - Modifier `script.js`
   - Mettre à jour les dates et lieux

3. **Configuration SEO**
   - Ajouter vos meta tags dans `<head>`
   - Google Search Console
   - Google Analytics

---

## 📱 Tester sur Mobile

### Avant de livrer:
1. Ouvrir le site sur téléphone
2. Tester tous les boutons
3. Vérifier le responsive design
4. Tester les popups

### Outils de test:
- Chrome DevTools: F12 → Toggle Device Toolbar
- https://responsively.app/
- https://www.mobiletest.me/

---

## 🛠️ Troubleshooting Déploiement

### "Le logo ne s'affiche pas"
- ✓ Vérifier que `Logo Azura.png` est dans le dossier racine
- ✓ Vérifier l'orthographe exacte (doit être `Logo Azura.png`)
- ✓ Vider le cache: Ctrl+Shift+Del (ou Cmd+Shift+Del sur Mac)

### "Les styles ne s'affichent pas"
- ✓ Vérifier que `style.css` est au même niveau que `index.html`
- ✓ Recharger la page (Ctrl+F5)
- ✓ Vérifier les erreurs dans la console (F12)

### "Les événements ne s'affichent pas"
- ✓ Vérifier que `script.js` est chargé
- ✓ Ouvrir la console (F12) et vérifier les erreurs
- ✓ Vérifier la syntaxe de `script.js`

### "Le formulaire ne fonctionne pas"
- ✓ Le site utilise `mailto:` - nécessite un client email
- ✓ Alternative: intégrer un service comme Formspree
- ✓ Vérifier que `info@azurabrussels.com` est correct

### "Le site est lent"
- ✓ Compresser les images
- ✓ Vérifier les fichiers CSS/JS (utiliser minification)
- ✓ Vérifier le CDN (selon hébergeur)

### "La modale ne s'ouvre pas"
- ✓ Vérifier que `script.js` est chargé (F12)
- ✓ Vérifier la console pour les erreurs
- ✓ Tester dans un navigateur différent

---

## 📞 Support

### Besoin d'aide ?

1. **Vérifier le console (F12)**
   - Messages d'erreur utiles
   - Cliquer "Console" pour les logs

2. **Vérifier les fichiers**
   - Tous les fichiers sont au même niveau?
   - Les noms sont exactement corrects?
   - Pas d'extensions doubles (.html.html)?

3. **Recommencer**
   - Supprimer le projet
   - Télécharger les fichiers à nouveau
   - Rédéployer proprement

---

## ✨ Prochaines Étapes

Après le déploiement réussi:

1. **Améliorations optionnelles**
   - [ ] Ajouter Google Analytics
   - [ ] Ajouter WhatsApp Business link
   - [ ] Caméra intégrée pour événements en live
   - [ ] Newsletter signup
   - [ ] Système de réservation en ligne

2. **Maintenance**
   - Mettre à jour les événements chaque semaine
   - Répondre aux mails de contact
   - Vérifier que le site fonctionne

3. **Marketing**
   - Partager le site sur les réseaux
   - Ajouter le lien en bio Instagram/Facebook
   - Promouvoir auprès des clients

---

## 🎉 C'est Tout !

Votre site AZURA Brussels est maintenant en ligne et prêt à accueillir vos clients !

**Prochaine étape:** Promouvoir votre site sur les réseaux sociaux 📱

---

**Questions? Contact:** info@azurabrussels.com
