(function () {
  'use strict';

  const THEME_STORAGE_KEY = 'gr-theme';
  const LANG_STORAGE_KEY = 'gr-lang';
  const LIGHT_THEME_COLOR = '#F8FAFC';
  const DARK_THEME_COLOR = '#0B1120';

  const translations = {
    pt: {
      'nav.home': 'Início',
      'nav.projects': 'Projetos',
      'nav.tech': 'Tecnologias',
      'nav.experience': 'Experiência',
      'nav.contact': 'Contato',
      'hero.experienceBadge': '5+ anos de experiência',
      'hero.segmentsShort': 'Fintech · Agro · Edu · Mídia',
      'hero.title': 'Construindo soluções digitais escaláveis, da arquitetura à produção.',
      'hero.subtitle': 'Especializado em engenharia mobile, arquitetura de software e integração de serviços backend. Atuação em produtos complexos nos segmentos de fintech, agronegócio, educação, mídia e e-commerce.',
      'hero.ctaSolutions': 'Ver soluções',
      'hero.ctaCv': 'Baixar currículo',
      'hero.segmentsTitle': 'Segmentos de atuação',
      'seg.agro': 'Agronegócio',
      'seg.edu': 'Educação',
      'seg.media': 'Mídia',
      'projects.eyebrow': '01 / Soluções & Estudos de Caso',
      'projects.heading': 'Soluções construídas em produção',
      'projects.readMore': 'Ver estudo de caso',
      'case1.tag': 'Fintech · Mercado Financeiro',
      'case1.title': 'Plataforma White Label para corretoras de investimentos',
      'case1.desc': 'Base arquitetural multi-tenant para aplicativos de investimentos personalizáveis por marca, com foco em performance e governança de releases.',
      'case2.tag': 'Banking · Micro-apps',
      'case2.title': 'ASA — Banking e Investimentos',
      'case2.desc': 'Ecossistema financeiro estruturado em micro-apps independentes, permitindo evolução paralela entre squads e isolamento de domínios críticos.',
      'case3.tag': 'Agronegócio · Offline-first',
      'case3.title': 'DigiFarmz — Aplicação Offline-first',
      'case3.desc': 'Aplicação móvel resiliente para operações agrícolas em áreas remotas sem internet, com fila de sincronização e resolução de conflitos.',
      'case4.tag': 'Multi-produto · Design Systems',
      'case4.title': 'FTeam — White Label & Design Systems',
      'case4.desc': 'Construção de pacotes compartilhados de UI e temas dinâmicos que aceleram a entrega de novos aplicativos preservando consistência visual.',
      'tech.eyebrow': '02 / Tecnologias',
      'tech.heading': 'Stack & Especialidades Técnicas',
      'tech.offline': 'SQLite, Drift, Sync Engines, Fila de Eventos, Cache Local',
      'tech.quality': 'Testes Unitários, Widget & Integração, Golden Tests, Code Review',
      'tech.ai': 'LLMs, AI-assisted Engineering, Integração de APIs de IA',
      'tech.leadership': 'Mentoria, Arquitetura de Squads, RFCs, Alinhamento Técnico',
      'exp.eyebrow': '03 / Trajetória',
      'exp.heading': 'Experiência Profissional & Formação Acadêmica',
      'exp1.period': 'Março de 2026 – Atual',
      'exp1.desc': 'Desenvolvimento e evolução de plataformas mobile para o mercado financeiro e corretoras de investimentos, com foco em arquitetura escalável, tempo real e alta confiabilidade.',
      'exp2.role': 'Mobile Sênior Developer',
      'exp2.period': 'Julho de 2024 – Fevereiro de 2026',
      'exp2.desc': 'Atuação sênior na construção de soluções de banking e investimentos (ASA) com arquitetura de micro-apps, liderança técnica de entregas e integração com serviços backend.',
      'exp3.period': 'Agosto de 2022 – Junho de 2024',
      'exp3.desc': 'Desenvolvimento de aplicação offline-first para agronegócio de precisão, garantindo coleta de dados em campo sem conectividade e sincronização resiliente.',
      'exp4.period': 'Agosto de 2021 – Agosto de 2022',
      'exp4.desc': 'Arquitetura e desenvolvimento de aplicações White Label e Design Systems reutilizáveis para múltiplos clientes nos segmentos de educação, mídia e e-commerce.',
      'edu1.period': '2026 – 2028 · Pós-graduação',
      'edu1.title': 'Especialização em Programação para Dispositivos Móveis',
      'edu1.school': 'UTFPR — Universidade Tecnológica Federal do Paraná',
      'edu2.period': '2016 – 2021 · Graduação',
      'edu2.title': 'Bacharelado em Ciência da Computação',
      'edu2.school': 'UESPI — Universidade Estadual do Piauí',
      'edu3.tag': 'Certificações & Comunidade',
      'edu3.title': 'Palestras & Treinamentos',
      'edu3.desc': 'Palestra destaque: “Além dos widgets: construindo uma carreira com Flutter”.',
      'contact.eyebrow': '04 / Contato',
      'contact.heading': 'Vamos conversar sobre engenharia?',
      'contact.desc': 'Teresina, Piauí, Brasil · Disponível para projetos estratégicos, liderança técnica e palestras.',
      'footer.location': 'Teresina, Piauí, Brasil',
      'modal.highlightsLabel': 'Destaques de arquitetura',
      'toast.printCv': 'Preparando versão para impressão / PDF...'
    },
    en: {
      'nav.home': 'Home',
      'nav.projects': 'Projects',
      'nav.tech': 'Tech Stack',
      'nav.experience': 'Experience',
      'nav.contact': 'Contact',
      'hero.experienceBadge': '5+ years of experience',
      'hero.segmentsShort': 'Fintech · Agro · Edu · Media',
      'hero.title': 'Building scalable digital solutions, from architecture to production.',
      'hero.subtitle': 'Specialized in mobile engineering, software architecture, and backend service integration. Experience delivering complex products across fintech, agribusiness, education, media, and e-commerce.',
      'hero.ctaSolutions': 'View solutions',
      'hero.ctaCv': 'Download resume',
      'hero.segmentsTitle': 'Industry domains',
      'seg.agro': 'Agribusiness',
      'seg.edu': 'Education',
      'seg.media': 'Media',
      'projects.eyebrow': '01 / Solutions & Case Studies',
      'projects.heading': 'Production-grade solutions',
      'projects.readMore': 'View case study',
      'case1.tag': 'Fintech · Capital Markets',
      'case1.title': 'White Label Platform for Investment Brokerages',
      'case1.desc': 'Multi-tenant architectural foundation for brand-customizable investment apps, focused on real-time performance and release governance.',
      'case2.tag': 'Banking · Micro-apps',
      'case2.title': 'ASA — Banking & Investments',
      'case2.desc': 'Financial ecosystem structured as independent micro-apps, enabling parallel squad delivery and strict isolation of critical domains.',
      'case3.tag': 'Agribusiness · Offline-first',
      'case3.title': 'DigiFarmz — Offline-first Application',
      'case3.desc': 'Resilient mobile application for precision agriculture in remote areas without connectivity, featuring sync queues and conflict resolution.',
      'case4.tag': 'Multi-product · Design Systems',
      'case4.title': 'FTeam — White Label & Design Systems',
      'case4.desc': 'Shared UI packages and dynamic theming infrastructure accelerating delivery across multiple client apps while preserving visual consistency.',
      'tech.eyebrow': '02 / Technologies',
      'tech.heading': 'Stack & Technical Specialties',
      'tech.offline': 'SQLite, Drift, Sync Engines, Event Queues, Local Cache',
      'tech.quality': 'Unit, Widget & Integration Tests, Golden Tests, Code Review',
      'tech.ai': 'LLMs, AI-assisted Engineering, AI API Integration',
      'tech.leadership': 'Mentorship, Squad Architecture, RFCs, Technical Alignment',
      'exp.eyebrow': '03 / Career',
      'exp.heading': 'Professional Experience & Education',
      'exp1.period': 'March 2026 – Present',
      'exp1.desc': 'Development and evolution of mobile platforms for financial markets and investment brokerages, focused on scalable architecture, real-time data, and high reliability.',
      'exp2.role': 'Senior Mobile Developer',
      'exp2.period': 'July 2024 – February 2026',
      'exp2.desc': 'Senior role building banking and investment solutions (ASA) with micro-apps architecture, technical delivery leadership, and backend integration.',
      'exp3.period': 'August 2022 – June 2024',
      'exp3.desc': 'Development of an offline-first application for precision agribusiness, ensuring field data collection without connectivity and resilient synchronization.',
      'exp4.period': 'August 2021 – August 2022',
      'exp4.desc': 'Architecture and development of White Label applications and reusable Design Systems for multiple clients across education, media, and e-commerce.',
      'edu1.period': '2026 – 2028 · Postgraduate',
      'edu1.title': 'Specialization in Mobile Device Programming',
      'edu1.school': 'UTFPR — Federal University of Technology - Paraná',
      'edu2.period': '2016 – 2021 · Bachelor’s Degree',
      'edu2.title': 'B.Sc. in Computer Science',
      'edu2.school': 'UESPI — State University of Piauí',
      'edu3.tag': 'Certifications & Community',
      'edu3.title': 'Talks & Workshops',
      'edu3.desc': 'Featured talk: “Beyond widgets: building a career with Flutter”.',
      'contact.eyebrow': '04 / Contact',
      'contact.heading': 'Let’s talk about engineering?',
      'contact.desc': 'Teresina, Piauí, Brazil · Available for strategic projects, technical leadership, and talks.',
      'footer.location': 'Teresina, Piauí, Brazil',
      'modal.highlightsLabel': 'Architecture highlights',
      'toast.printCv': 'Preparing print / PDF view...'
    }
  };

  const caseStudies = {
    whitelabel: {
      stack: ['Flutter', 'Dart', 'White Label', 'Clean Architecture', 'CI/CD'],
      pt: {
        tag: 'Fintech · Mercado Financeiro',
        title: 'Plataforma White Label para corretoras de investimentos',
        summary: 'Base arquitetural multi-tenant projetada para atender múltiplas corretoras com identidade visual própria, mantendo um núcleo único de negócio, alta performance em dados em tempo real e pipeline automatizado de publicação nas lojas.',
        highlights: [
          'Separação clara entre núcleo de domínio financeiro e camada de customização por marca (temas, flags e assets).',
          'Integração contínua com sabores (flavors) e automação de builds para App Store e Google Play.',
          'Padronização de contratos com APIs e monitoramento de estabilidade em produção.'
        ]
      },
      en: {
        tag: 'Fintech · Capital Markets',
        title: 'White Label Platform for Investment Brokerages',
        summary: 'Multi-tenant architectural foundation designed to serve multiple brokerages with custom branding while maintaining a unified core, high real-time performance, and automated store release pipelines.',
        highlights: [
          'Clean separation between core financial domain and brand customization layer (themes, feature flags, assets).',
          'Flavor-based CI/CD pipelines automating builds for both App Store and Google Play.',
          'Standardized API contracts and production stability monitoring.'
        ]
      }
    },
    asa: {
      stack: ['Flutter', 'Micro-apps', 'BLoC', 'REST / OAuth2', 'CI/CD'],
      pt: {
        tag: 'Banking · Micro-apps',
        title: 'ASA — Banking e Investimentos',
        summary: 'Ecossistema financeiro estruturado em micro-apps desacoplados, permitindo que múltiplas squads evoluam jornadas de conta digital e investimentos de forma independente, segura e testável.',
        highlights: [
          'Arquitetura modular com isolamento de dependências e contratos explícitos de navegação entre micro-apps.',
          'Gestão de estado previsível com BLoC e cobertura abrangente de testes unitários e de integração.',
          'Liderança técnica em decisões arquiteturais, code reviews e alinhamento entre mobile e backend.'
        ]
      },
      en: {
        tag: 'Banking · Micro-apps',
        title: 'ASA — Banking & Investments',
        summary: 'Financial ecosystem structured into decoupled micro-apps, enabling multiple squads to ship digital banking and investment journeys independently with strong domain isolation.',
        highlights: [
          'Modular architecture with strict dependency boundaries and explicit cross-module navigation contracts.',
          'Predictable state management with BLoC and comprehensive unit and integration test coverage.',
          'Technical leadership across architectural decisions, code reviews, and mobile-backend alignment.'
        ]
      }
    },
    digifarmz: {
      stack: ['Flutter', 'Offline-first', 'SQLite / Drift', 'Sync Engine'],
      pt: {
        tag: 'Agronegócio · Offline-first',
        title: 'DigiFarmz — Aplicação Offline-first',
        summary: 'Aplicativo de campo para agronegócio de precisão projetado para operar integralmente sem conexão com a internet, garantindo integridade dos dados agronômicos e sincronização automática quando há rede.',
        highlights: [
          'Persistência local estruturada com SQLite/Drift e fila transacional de eventos pendentes.',
          'Mecanismo resiliente de sincronização bidirecional com tratamento de falhas e conflitos.',
          'Otimização de consumo de bateria e armazenamento em dispositivos usados em campo.'
        ]
      },
      en: {
        tag: 'Agribusiness · Offline-first',
        title: 'DigiFarmz — Offline-first Application',
        summary: 'Field application for precision agriculture engineered to operate seamlessly without internet connectivity, ensuring agronomic data integrity and automatic synchronization once online.',
        highlights: [
          'Structured local persistence using SQLite/Drift with a transactional pending-events queue.',
          'Resilient bidirectional sync engine with retry policies and conflict resolution.',
          'Battery and local storage optimization for rugged field devices.'
        ]
      }
    },
    fteam: {
      stack: ['Flutter', 'Design System', 'Packages', 'White Label'],
      pt: {
        tag: 'Multi-produto · Design Systems',
        title: 'FTeam — White Label & Design Systems',
        summary: 'Construção de bibliotecas compartilhadas de interface, tokens de design e componentes acessíveis para acelerar o lançamento de aplicativos nos setores de educação, mídia e e-commerce.',
        highlights: [
          'Design System versionado em pacotes internos com suporte nativo a temas dinâmicos.',
          'Redução significativa do tempo de setup de novos projetos e maior consistência visual.',
          'Documentação de componentes e testes visuais (Golden Tests) para evitar regressões.'
        ]
      },
      en: {
        tag: 'Multi-product · Design Systems',
        title: 'FTeam — White Label & Design Systems',
        summary: 'Development of shared UI libraries, design tokens, and accessible components to accelerate app delivery across education, media, and e-commerce.',
        highlights: [
          'Versioned Design System distributed as internal packages with native dynamic theming.',
          'Significant reduction in new project setup time and consistent UX across products.',
          'Component documentation and Golden Tests to prevent visual regressions.'
        ]
      }
    }
  };

  let currentLang = 'pt';
  let toastTimer = null;

  function getStoredValue(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function setStoredValue(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function applyTheme(isDark) {
    const root = document.documentElement;
    const themeIcon = document.getElementById('theme-icon');
    const metaTheme = document.getElementById('meta-theme-color');

    root.classList.toggle('dark', isDark);
    if (themeIcon) {
      themeIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? DARK_THEME_COLOR : LIGHT_THEME_COLOR);
    }
  }

  function initTheme() {
    const saved = getStoredValue(THEME_STORAGE_KEY);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = saved ? saved === 'dark' : prefersDark;
    applyTheme(isDark);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        const nextIsDark = !document.documentElement.classList.contains('dark');
        applyTheme(nextIsDark);
        setStoredValue(THEME_STORAGE_KEY, nextIsDark ? 'dark' : 'light');
      });
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'pt';
    const dict = translations[currentLang];

    document.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-BR';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    const langLabel = document.getElementById('lang-label');
    if (langLabel) {
      langLabel.textContent = currentLang === 'pt' ? 'PT / EN' : 'EN / PT';
    }
  }

  function initLanguage() {
    const savedLang = getStoredValue(LANG_STORAGE_KEY);
    if (savedLang === 'en' || savedLang === 'pt') {
      applyLanguage(savedLang);
    }

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        const nextLang = currentLang === 'pt' ? 'en' : 'pt';
        applyLanguage(nextLang);
        setStoredValue(LANG_STORAGE_KEY, nextLang);
      });
    }
  }

  function setDrawerOpen(open) {
    const drawer = document.getElementById('mobile-drawer');
    const menuBtn = document.getElementById('menu-toggle');
    const menuIcon = document.getElementById('menu-icon');
    if (!drawer || !menuBtn) return;

    drawer.classList.toggle('hidden', !open);
    drawer.classList.toggle('flex', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    if (menuIcon) {
      menuIcon.textContent = open ? 'close' : 'menu';
    }
  }

  function initMobileDrawer() {
    const menuBtn = document.getElementById('menu-toggle');
    if (!menuBtn) return;

    menuBtn.addEventListener('click', function () {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add('hidden');
    }, 3000);
  }

  function openCaseModal(caseId) {
    const data = caseStudies[caseId];
    const modal = document.getElementById('case-modal');
    if (!data || !modal) return;

    const localized = data[currentLang];
    document.getElementById('modal-tag').textContent = localized.tag;
    document.getElementById('modal-title').textContent = localized.title;
    document.getElementById('modal-summary').textContent = localized.summary;

    const listEl = document.getElementById('modal-highlights');
    listEl.innerHTML = '';
    localized.highlights.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      listEl.appendChild(li);
    });

    const stackEl = document.getElementById('modal-stack');
    stackEl.innerHTML = '';
    data.stack.forEach(function (tech) {
      const span = document.createElement('span');
      span.className = 'px-gutter-sm py-gutter-xs rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant';
      span.textContent = tech;
      stackEl.appendChild(span);
    });

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeCaseModal() {
    const modal = document.getElementById('case-modal');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  function initModalsAndActions() {
    document.querySelectorAll('.open-case-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openCaseModal(btn.getAttribute('data-case'));
      });
    });

    const closeBtn = document.getElementById('modal-close');
    const modal = document.getElementById('case-modal');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeCaseModal);
    }

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeCaseModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeCaseModal();
        setDrawerOpen(false);
      }
    });

    const cvBtn = document.getElementById('download-cv-btn');
    if (cvBtn) {
      cvBtn.addEventListener('click', function () {
        showToast(translations[currentLang]['toast.printCv']);
        setTimeout(function () {
          window.print();
        }, 250);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initLanguage();
    initMobileDrawer();
    initModalsAndActions();
  });
})();
