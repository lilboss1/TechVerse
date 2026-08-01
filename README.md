# TechVerse — Actualités Technologie

Site web d'actualités technologiques couvrant l'intelligence artificielle, le développement web, le mobile, la cybersécurité et plus encore.

## 📁 Structure du projet

```
site for tecnologie/
├── index.html              # Page principale (HTML5 sémantique)
├── css/
│   └── style.css           # Feuille de styles complète (thème sombre/clair)
├── js/
│   └── script.js           # Fonctionnalités interactives
├── images/
│   ├── ai-placeholder.svg  # Image placeholder IA
│   ├── web-placeholder.svg # Image placeholder Web
│   ├── mobile-placeholder.svg # Image placeholder Mobile
│   ├── security-placeholder.svg # Image placeholder Sécurité
│   └── og-image.svg        # Image Open Graph pour le partage social
└── README.md               # Ce fichier
```

## ✨ Fonctionnalités

### Design & Thème
- **Thème sombre/clair** — Bascule avec persistance dans `localStorage`
- **Design responsive** — Adaptatif mobile, tablette et desktop
- **Animations scroll** — Fade-in au défilement avec IntersectionObserver
- **Scroll spy** — Navigation active qui se met à jour au scroll
- **Personnalisation** — Variables CSS pour une adaptation facile

### Contenu
- **6 articles** répartis en 4 catégories (IA, Web, Mobile, Sécurité)
- **Section Tendances** avec classement des sujets phares
- **Lecture estimée** — Temps de lecture affiché par article
- **Tags populaires** — Nuage de mots-clés cliquables
- **Articles récents** — Liste latérale des derniers articles publiés

### Interaction
- **Recherche en direct** — Filtrage instantané par mot-clé
- **Filtres par catégorie** — Boutons pour filtrer les articles
- **Pagination** — Navigation par pages (6 articles/page)
- **Modal d'article** — Lecture complète au clic avec partage et impression
- **Partage social** — Boutons de partage Twitter
- **Newsletter** — Formulaire d'inscription avec validation

### Accessibilité & SEO
- **HTML sémantique** — `<header>`, `<main>`, `<nav>`, `<article>`, `<footer>`
- **ARIA labels** — Labels pour les éléments interactifs
- **Skip link** — Lien d'évitement pour la navigation au clavier
- **Meta tags SEO** — Open Graph, Twitter Cards, description, mots-clés
- **Images avec `alt`** — Texte alternatif sur toutes les images
- **Lazy loading** — Chargement différé des images

### Expérience Utilisateur
- **Préchargeur** — Animation de chargement au démarrage
- **Bannière de cookies** — Conformité RGPD avec consentement persisté
- **Bouton retour en haut** — Apparaît après défilement
- **Breadcrumbs** — Fil d'Ariane pour la navigation
- **Menu mobile** — Navigation hamburger responsive
- **Styles d'impression** — Mise en page optimisée pour l'impression

## 🚀 Installation et utilisation

### Prérequis
Aucun — le site est entièrement statique et fonctionne sans serveur.

### Lancement local

1. Ouvrez le dossier du projet dans votre terminal.
2. Lancez un serveur HTTP local :

```bash
python3 -m http.server 8080
```

3. Ouvrez votre navigateur à l'adresse :

```
http://localhost:8080
```

### Déploiement
Le site peut être déployé sur n'importe quel hébergeur statique :
- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Cloudflare Pages**

Il suffit de pousser le contenu du dossier vers un dépôt Git et d'activer le déploiement statique.

## 🛠️ Technologies utilisées

| Technologie | Usage |
|-------------|-------|
| HTML5 | Structure sémantique du site |
| CSS3 | Styles, animations, responsive, thèmes |
| JavaScript (ES6+) | Interactivité et fonctionnalités dynamiques |
| SVG | Images vectorielles et icônes |

## 🎨 Personnalisation

### Changer les couleurs
Modifiez les variables CSS dans `:root` dans `css/style.css` :

```css
--accent: #06b6d4;        /* Couleur principale */
--bg-primary: #0a0e17;    /* Couleur de fond */
--bg-card: #1a2235;       /* Couleur des cartes */
```

### Ajouter un article
Ajoutez un bloc `<article>` dans `index.html` dans le `#articlesGrid` :

```html
<article class="article-card" data-category="ai" data-title="Titre de l'article">
  <div class="card-image">
    <img src="images/ai-placeholder.svg" alt="Description" loading="lazy">
  </div>
  <div class="card-body">
    <span class="card-tag" data-tag="ai">IA</span>
    <h3>Titre de l'article</h3>
    <p>Résumé de l'article...</p>
    <div class="card-meta">
      <span class="author">Par Auteur</span>
      <span class="date">Date</span>
      <span class="reading-time" data-reading-time="5">5 min</span>
    </div>
    <div class="card-actions">
      <button class="btn btn-sm btn-primary read-more" data-article-id="X">Lire la suite</button>
    </div>
  </div>
</article>
```

N'oubliez pas d'ajouter les données correspondantes dans la fonction `getArticleData()` de `js/script.js`.

### Changer le nombre d'articles par page
Modifiez la constante `ARTICLES_PER_PAGE` dans `js/script.js` :

```javascript
var ARTICLES_PER_PAGE = 6;
```

## 📝 Licence

© 2026 TechVerse. Tous droits réservés.

## 📧 Contact

Pour toute question ou suggestion, ouvrez une issue sur le dépôt du projet.