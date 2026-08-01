document.addEventListener('DOMContentLoaded', function () {
  var preloader = document.getElementById('preloader');
  var menuToggle = document.getElementById('menuToggle');
  var mainNav = document.getElementById('mainNav');
  var themeToggle = document.getElementById('themeToggle');
  var searchInput = document.getElementById('searchInput');
  var searchClear = document.getElementById('searchClear');
  var filterButtons = document.getElementById('filterButtons');
  var articlesGrid = document.getElementById('articlesGrid');
  var prevPage = document.getElementById('prevPage');
  var nextPage = document.getElementById('nextPage');
  var pageInfo = document.getElementById('pageInfo');
  var noResults = document.getElementById('noResults');
  var newsletterForm = document.getElementById('newsletterForm');
  var formMessage = document.getElementById('formMessage');
  var navLinks = document.querySelectorAll('.main-nav a');
  var sections = document.querySelectorAll('section[id]');
  var modal = document.getElementById('articleModal');
  var modalOverlay = document.getElementById('modalOverlay');
  var modalClose = document.getElementById('modalClose');
  var modalBody = document.getElementById('modalBody');
  var backToTop = document.getElementById('backToTop');
  var cookieBanner = document.getElementById('cookieBanner');
  var cookieAccept = document.getElementById('cookieAccept');
  var cookieDecline = document.getElementById('cookieDecline');
  var breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
  var headerSearch = document.getElementById('headerSearch');
  var siteHeader = document.getElementById('siteHeader');

  var ARTICLES_PER_PAGE = 6;
  var currentPage = 1;
  var currentFilter = 'all';
  var currentSearch = '';

  function hidePreloader() {
    if (preloader) {
      preloader.classList.add('hidden');
      setTimeout(function () {
        if (preloader.parentNode) {
          preloader.parentNode.removeChild(preloader);
        }
      }, 500);
    }
  }

  function initTheme() {
    var saved = localStorage.getItem('techverse-theme');
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme');
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('techverse-theme', next);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  function initMobileMenu() {
    if (!menuToggle || !mainNav) return;

    menuToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  function initSearch() {
    if (!searchInput) return;

    searchInput.addEventListener('input', function () {
      var query = searchInput.value.trim().toLowerCase();
      currentSearch = query;

      if (searchClear) {
        searchClear.classList.toggle('visible', query.length > 0);
      }

      filterArticles();
    });

    if (searchClear) {
      searchClear.addEventListener('click', function () {
        searchInput.value = '';
        currentSearch = '';
        searchClear.classList.remove('visible');
        filterArticles();
        searchInput.focus();
      });
    }
  }

  function filterArticles() {
    if (!articlesGrid) return;

    var cards = articlesGrid.querySelectorAll('.article-card');
    var visibleCount = 0;

    cards.forEach(function (card) {
      var category = card.getAttribute('data-category') || '';
      var title = (card.getAttribute('data-title') || '').toLowerCase();
      var text = card.textContent.toLowerCase();

      var matchesCategory = currentFilter === 'all' || category === currentFilter;
      var matchesSearch = currentSearch === '' || title.indexOf(currentSearch) !== -1 || text.indexOf(currentSearch) !== -1;

      if (matchesCategory && matchesSearch) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }

    updatePagination(visibleCount);
  }

  function updatePagination(totalVisible) {
    if (!pageInfo || !prevPage || !nextPage) return;

    var totalPages = Math.ceil(totalVisible / ARTICLES_PER_PAGE) || 1;
    if (totalPages < 1) totalPages = 1;

    if (currentPage > totalPages) {
      currentPage = totalPages;
    }

    pageInfo.textContent = 'Page ' + currentPage + ' sur ' + totalPages;
    prevPage.disabled = currentPage <= 1;
    nextPage.disabled = currentPage >= totalPages;

    var cards = articlesGrid.querySelectorAll('.article-card');
    var visibleCards = [];
    cards.forEach(function (card) {
      if (!card.classList.contains('hidden')) {
        visibleCards.push(card);
      }
    });

    var start = (currentPage - 1) * ARTICLES_PER_PAGE;
    var end = start + ARTICLES_PER_PAGE;

    visibleCards.forEach(function (card, index) {
      if (index >= start && index < end) {
        card.classList.remove('hidden');
        card.style.animationDelay = (index % ARTICLES_PER_PAGE) * 0.1 + 's';
      } else {
        card.classList.add('hidden');
      }
    });
  }

  function initFilterButtons() {
    if (!filterButtons) return;

    filterButtons.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter-btn');
      if (!btn) return;

      currentFilter = btn.getAttribute('data-filter') || 'all';
      currentPage = 1;

      filterButtons.querySelectorAll('.filter-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      filterArticles();
    });
  }

  function initPagination() {
    if (prevPage) {
      prevPage.addEventListener('click', function () {
        if (currentPage > 1) {
          currentPage--;
          filterArticles();
          window.scrollTo({ top: document.getElementById('articles').offsetTop - 80, behavior: 'smooth' });
        }
      });
    }

    if (nextPage) {
      nextPage.addEventListener('click', function () {
        var totalVisible = getVisibleCardCount();
        var totalPages = Math.ceil(totalVisible / ARTICLES_PER_PAGE) || 1;
        if (currentPage < totalPages) {
          currentPage++;
          filterArticles();
          window.scrollTo({ top: document.getElementById('articles').offsetTop - 80, behavior: 'smooth' });
        }
      });
    }
  }

  function getVisibleCardCount() {
    if (!articlesGrid) return 0;
    var cards = articlesGrid.querySelectorAll('.article-card');
    var count = 0;
    cards.forEach(function (card) {
      if (!card.classList.contains('hidden')) count++;
    });
    return count;
  }

  function initNewsletter() {
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var emailInput = newsletterForm.querySelector('input[type="email"]');
      var email = emailInput ? emailInput.value.trim() : '';

      if (!email) {
        showFormMessage('Veuillez entrer une adresse email.', 'error');
        return;
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormMessage('Adresse email invalide.', 'error');
        return;
      }

      showFormMessage('Inscription réussie ! Bienvenue dans la newsletter.', 'success');
      newsletterForm.reset();
    });
  }

  function showFormMessage(message, type) {
    if (!formMessage) return;
    formMessage.textContent = message;
    formMessage.className = 'form-message ' + type;
    setTimeout(function () {
      formMessage.textContent = '';
      formMessage.className = 'form-message';
    }, 4000);
  }

  function initScrollSpy() {
    if (navLinks.length === 0 || sections.length === 0) return;

    var observerOptions = {
      root: null,
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0
    };

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  function initScrollAnimations() {
    var animatedElements = document.querySelectorAll('.article-card, .trending-card');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initBackToTop() {
    if (!backToTop) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initCookieBanner() {
    if (!cookieBanner) return;

    var consent = localStorage.getItem('techverse-cookie-consent');
    if (consent) {
      cookieBanner.classList.remove('visible');
    } else {
      setTimeout(function () {
        cookieBanner.classList.add('visible');
      }, 1000);
    }

    if (cookieAccept) {
      cookieAccept.addEventListener('click', function () {
        localStorage.setItem('techverse-cookie-consent', 'accepted');
        cookieBanner.classList.remove('visible');
      });
    }

    if (cookieDecline) {
      cookieDecline.addEventListener('click', function () {
        localStorage.setItem('techverse-cookie-consent', 'declined');
        cookieBanner.classList.remove('visible');
      });
    }
  }

  function initModal() {
    if (!modal || !modalClose || !modalOverlay) return;

    var readMoreButtons = document.querySelectorAll('.read-more');
    var trendingCards = document.querySelectorAll('.trending-card[data-article-id]');

    function openModal(articleId) {
      var article = getArticleData(articleId);
      if (!article) return;

      modalBody.innerHTML = '';

      var tagClass = 'card-tag';
      var tagDataAttr = 'data-tag="' + article.category + '"';

      var tagHtml = '<span class="' + tagClass + '" ' + tagDataAttr + '>' + article.tag + '</span>';

      var metaHtml = '<span class="author">Par ' + article.author + '</span>' +
        '<span class="date">' + article.date + '</span>' +
        '<span class="reading-time" data-reading-time="' + article.readingTime + '">' + article.readingTime + ' min de lecture</span>';

      var imageHtml = '<div class="modal-image">' +
        '<img src="' + article.image + '" alt="' + article.title + '" loading="lazy">' +
        '</div>';

      var textHtml = '<div class="modal-text">' +
        article.fullText +
        '</div>';

      var actionsHtml = '<div class="modal-actions">' +
        '<button class="btn btn-primary share-btn-modal" data-share-url="' + article.shareUrl + '" data-share-title="' + article.title + '">Partager</button>' +
        '<button class="btn btn-outline" onclick="window.print()">Imprimer</button>' +
        '</div>';

      modalBody.innerHTML = tagHtml +
        '<h2 id="modalTitle">' + article.title + '</h2>' +
        '<div class="modal-meta">' + metaHtml + '</div>' +
        imageHtml +
        textHtml +
        actionsHtml;

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';

      var shareBtn = modalBody.querySelector('.share-btn-modal');
      if (shareBtn) {
        shareBtn.addEventListener('click', function () {
          shareArticle(article.shareUrl, article.title);
        });
      }
    }

    function closeModal() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    modalOverlay.addEventListener('click', closeModal);
    modalClose.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    readMoreButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var articleId = btn.getAttribute('data-article-id');
        openModal(articleId);
      });
    });

    trendingCards.forEach(function (card) {
      card.addEventListener('click', function () {
        var articleId = card.getAttribute('data-article-id');
        openModal(articleId);
      });
    });
  }

  function getArticleData(id) {
    var articles = {
      '1': {
        title: 'Les LLM open source surpassent les modèles propriétaires',
        author: 'Marie Dubois',
        date: '31 juillet 2026',
        readingTime: 4,
        category: 'ai',
        tag: 'IA',
        image: 'images/ai-placeholder.svg',
        shareUrl: 'https://techverse.example.com/llm-open-source',
        fullText: '<p>Les modèles de langage open source ont connu une progression fulgurante en 2026. Les derniers benchmarks montrent que des modèles comme Llama 4 et Mistral Large atteignent des performances comparables, voire supérieures, aux solutions propriétaires de Google et OpenAI.</p><p>Cette évolution marque un tournant majeur dans l\'industrie de l\'IA. Les entreprises peuvent désormais déployer des modèles puissants sans les contraintes de licence coûteuses ni les préoccupations de confidentialité liées au cloud.</p><p>Les développeurs bénéficient d\'une liberté totale pour fine-tuner ces modèles sur leurs données spécifiques, ouvrant la voie à des applications sectorielles toujours plus précises et adaptées.</p>'
      },
      '2': {
        title: 'CSS Container Queries : le changement de paradigme du responsive',
        author: 'Jean Morel',
        date: '29 juillet 2026',
        readingTime: 3,
        category: 'web',
        tag: 'Web',
        image: 'images/web-placeholder.svg',
        shareUrl: 'https://techverse.example.com/css-container-queries',
        fullText: '<p>Les Container Queries représentent une révolution dans la façon dont nous construisons des interfaces web adaptatives. Contrairement aux media queries qui réagissent à la taille de la fenêtre, les container queries réagissent à la taille de leur conteneur parent.</p><p>Cela permet aux développeurs de créer des composants véritablement modulaires et réutilisables, qui s\'adaptent automatiquement à leur contexte d\'insertion.</p><p>Le support navigateur est désormais excellent, avec plus de 92% de couverture mondiale. C\'est le moment idéal pour adopter cette technologie dans vos projets de production.</p>'
      },
      '3': {
        title: 'Flutter 4.0 arrive avec le support natif de l\'IA embarquée',
        author: 'Sophie Laurent',
        date: '27 juillet 2026',
        readingTime: 6,
        category: 'mobile',
        tag: 'Mobile',
        image: 'images/mobile-placeholder.svg',
        shareUrl: 'https://techverse.example.com/flutter-4',
        fullText: '<p>Google a annoncé la sortie de Flutter 4.0, apportant des changements majeurs pour le développement d\'applications mobiles. La nouveauté la plus attendue est l\'intégration native de TensorFlow Lite et de modèles d\'IA directement dans le framework.</p><p>Les développeurs peuvent désormais intégrer de la classification d\'images, de la reconnaissance textuelle et même des modèles génératifs directement dans leurs applications, sans dépendre de bibliothèques tierces.</p><p>Les performances ont également été améliorées, avec un rendu 30% plus rapide et une consommation mémoire réduite de 20% par rapport à Flutter 3.x.</p>'
      },
      '4': {
        title: 'Zero Trust Architecture : les entreprises adoptent en masse',
        author: 'Pierre Bernard',
        date: '25 juillet 2026',
        readingTime: 5,
        category: 'securite',
        tag: 'Sécurité',
        image: 'images/security-placeholder.svg',
        shareUrl: 'https://techverse.example.com/zero-trust',
        fullText: '<p>Selon une étude récente de Gartner, plus de 60% des grandes entreprises ont adopté une stratégie Zero Trust en 2026, contre seulement 35% en 2024. Cette approche de sécurité part du principe qu\'aucun utilisateur ou appareil ne doit être automatiquement approuvé.</p><p>Les organisations mettent en place des vérifications d\'identité continues, un micro-segmentage du réseau et un chiffrement de bout en bout pour chaque communication.</p><p>Les avantages sont significatifs : réduction de 73% des violations de données internes et amélioration de la conformité réglementaire avec le RGPD et le NIS2.</p>'
      },
      '5': {
        title: 'L\'IA générative transforme l\'industrie créative',
        author: 'Claire Fontaine',
        date: '23 juillet 2026',
        readingTime: 4,
        category: 'ai',
        tag: 'IA',
        image: 'images/ai-placeholder.svg',
        shareUrl: 'https://techverse.example.com/ia-creative',
        fullText: '<p>Les outils d\'IA générative ne sont plus de simples curiosités technologiques. Ils sont devenus des instruments de travail essentiels pour les designers, les musiciens et les réalisateurs.</p><p>Des plateformes comme Midjourney 6 et Suno 4 produisent désormais des résultats de qualité professionnelle, rivalisant avec le travail d\'artistes expérimentés dans certaines catégories.</p><p>Cependant, cette évolution soulève des questions éthiques importantes sur la propriété intellectuelle et l\'avenir des métiers créatifs. L\'industrie cherche un équilibre entre innovation et protection des créateurs humains.</p>'
      },
      '6': {
        title: 'WebAssembly 3.0 : des performances proches du natif',
        author: 'Thomas Renard',
        date: '21 juillet 2026',
        readingTime: 3,
        category: 'web',
        tag: 'Web',
        image: 'images/web-placeholder.svg',
        shareUrl: 'https://techverse.example.com/wasm-3',
        fullText: '<p>La spécification WebAssembly 3.0 introduit des fonctionnalités qui rapprochent encore davantage le web des performances des applications natives. Le nouveau modèle de mémoire partagée et les threads de travail améliorés ouvrent des possibilités inédites.</p><p>Des applications auparavant impossibles dans le navigateur, comme l\'édition vidéo en temps réel ou la simulation 3D complexe, deviennent désormais réalisables avec Wasm.</p><p>Les navigateurs majeurs ont déjà implémenté les nouvelles fonctionnalités, et les outils de compilation comme Rust et AssemblyScript bénéficient d\'un support natif.</p>'
      },
      '7': {
        title: 'Quantum Computing : les avancées de 2026',
        author: 'TechVerse Rédaction',
        date: '30 juillet 2026',
        readingTime: 7,
        category: 'ai',
        tag: 'IA',
        image: 'images/ai-placeholder.svg',
        shareUrl: 'https://techverse.example.com/quantum-2026',
        fullText: '<p>L\'informatique quantique franchit un cap décisif en 2026. Les principaux acteurs du secteur — IBM, Google et des startups spécialisées — ont annoncé des systèmes dépassant les 1000 qubits logiques stables.</p><p>Ces avancées rapprochent considérablement la possibilité d\'applications commerciales concrètes, notamment en cryptographie, en optimisation logistique et en simulation moléculaire pour la découverte de médicaments.</p><p>Les investissements dans le secteur ont atteint un record de 45 milliards de dollars cette année, reflétant la confiance des acteurs économiques dans le potentiel transformatif de cette technologie.</p>'
      },
      '8': {
        title: 'Edge Computing : le traitement des données à la source',
        author: 'TechVerse Rédaction',
        date: '28 juillet 2026',
        readingTime: 4,
        category: 'web',
        tag: 'Web',
        image: 'images/web-placeholder.svg',
        shareUrl: 'https://techverse.example.com/edge-computing',
        fullText: '<p>L\'edge computing continue de transformer l\'architecture des systèmes distribués. En traitant les données plus près de leur source, les organisations réduisent considérablement la latence tout en améliorant la confidentialité.</p><p>Les cas d\'usage se multiplient : véhicules autonomes, usines intelligentes, villes connectées et dispositifs médicaux portables bénéficient tous de cette approche.</p><p>Les fournisseurs cloud majeurs ont étendu leurs réseaux edge à plus de 50 nouvelles régions cette année, rendant cette technologie accessible à un plus grand nombre d\'entreprises.</p>'
      },
      '9': {
        title: 'Rust dépasse C++ dans les systèmes embarqués',
        author: 'TechVerse Rédaction',
        date: '26 juillet 2026',
        readingTime: 5,
        category: 'mobile',
        tag: 'Mobile',
        image: 'images/mobile-placeholder.svg',
        shareUrl: 'https://techverse.example.com/rust-embedded',
        fullText: '<p>Le langage Rust gagne du terrain dans le domaine des systèmes embarqués, dépassant C++ en popularité selon les dernières enquêtes auprès des développeurs.</p><p>Sa garantie de sécurité mémoire sans ramasse-miettes en fait un choix idéal pour les systèmes critiques où les bugs mémoire peuvent avoir des conséquences catastrophiques.</p><p>Des entreprises comme Toyota, Siemens et Airbus ont intégré Rust dans leurs chaînes de développement embarqué, citant la fiabilité accrue et la réduction du temps de débogage comme principaux avantages.</p>'
      }
    };

    return articles[id] || null;
  }

  function initShareButtons() {
    var shareButtons = document.querySelectorAll('.share-btn');

    shareButtons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var url = btn.getAttribute('data-share-url') || window.location.href;
        var title = btn.getAttribute('data-share-title') || document.title;
        shareArticle(url, title);
      });
    });
  }

  function shareArticle(url, title) {
    var text = title + ' — TechVerse';
    var shareUrl = 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url);
    window.open(shareUrl, '_blank', 'width=600,height=400');
  }

  function initMobileSearch() {
    if (!headerSearch) return;

    var searchToggle = document.createElement('button');
    searchToggle.className = 'search-toggle';
    searchToggle.setAttribute('aria-label', 'Rechercher');
    searchToggle.setAttribute('type', 'button');
    searchToggle.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';

    var actions = document.querySelector('.header-actions');
    if (actions) {
      actions.insertBefore(searchToggle, menuToggle);

      searchToggle.addEventListener('click', function () {
        if (window.innerWidth <= 768) {
          headerSearch.classList.toggle('open');
        } else {
          searchInput.focus();
        }
      });
    }
  }

  function initActiveNavHighlight() {
    var trendingCards = document.querySelectorAll('.trending-card');
    trendingCards.forEach(function (card) {
      card.style.cursor = 'pointer';
    });
  }

  function initCategoryLinks() {
    var categoryLinks = document.querySelectorAll('.category-list a[data-filter], .tag-cloud a[data-tag], .footer-col a[data-filter]');
    categoryLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var filter = link.getAttribute('data-filter') || link.getAttribute('data-tag');
        if (filter) {
          currentFilter = filter;
          currentPage = 1;
          if (filterButtons) {
            filterButtons.querySelectorAll('.filter-btn').forEach(function (b) {
              b.classList.remove('active');
              if (b.getAttribute('data-filter') === filter) {
                b.classList.add('active');
              }
            });
          }
          filterArticles();
          var articlesSection = document.getElementById('articles');
          if (articlesSection) {
            window.scrollTo({ top: articlesSection.offsetTop - 80, behavior: 'smooth' });
          }
        }
      });
    });
  }

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  function initReadingTime() {
    var readingTimeElements = document.querySelectorAll('.reading-time[data-reading-time]');
    readingTimeElements.forEach(function (el) {
      var minutes = el.getAttribute('data-reading-time');
      el.textContent = minutes + ' min de lecture';
    });
  }

  function init() {
    initTheme();
    initMobileMenu();
    initSearch();
    initFilterButtons();
    initPagination();
    initNewsletter();
    initScrollSpy();
    initScrollAnimations();
    initBackToTop();
    initCookieBanner();
    initModal();
    initShareButtons();
    initMobileSearch();
    initActiveNavHighlight();
    initCategoryLinks();
    initSmoothScroll();
    initReadingTime();

    window.addEventListener('load', function () {
      hidePreloader();
    });

    if (document.readyState === 'complete') {
      hidePreloader();
    }
  }

  init();
});