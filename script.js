let currentLang = 'en';
let currentSection = 'journey';

function getBrowserLanguage() {
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang.toLowerCase().startsWith('de')) {
        return 'de';
    }
    return 'en';
}

function getLanguageFromURL() {
    const url = new URL(window.location.href);
    const langParam = url.searchParams.get('lang');

    if (langParam === 'en' || langParam === 'de') {
        return langParam;
    }

    return getBrowserLanguage();
}

function getCurrentSection() {
    const hash = window.location.hash.substring(1);
    const validSections = ['journey', 'skills', 'languages', 'books', 'games'];
    return validSections.includes(hash) ? hash : 'journey';
}

document.addEventListener('DOMContentLoaded', () => {
    if (history.scrollRestoration) {
        history.scrollRestoration = 'manual';
    }

    currentLang = getLanguageFromURL();

    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        if (btn.dataset.lang === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    initLanguageToggle();
    initContactButton();
    initMobileMenu();

    currentSection = getCurrentSection();

    const url = new URL(window.location);
    if (!url.searchParams.has('lang')) {
        url.searchParams.set('lang', currentLang);
    }
    if (!url.hash) {
        url.hash = 'journey';
    }
    window.history.replaceState({}, '', url);

    initNavigation();
    updateNavigationText();
    updateUILabels();

    renderSection(currentSection);
    window.scrollTo(0, 0);
});


window.addEventListener('hashchange', () => {
    currentSection = getCurrentSection();

    const url = new URL(window.location);
    if (url.searchParams.get('lang') !== currentLang) {
        url.searchParams.set('lang', currentLang);
        window.history.replaceState({}, '', url);
    }

    renderSection(currentSection);
    updateActiveNavLink();
    updateNavigationText();
});


window.addEventListener('popstate', () => {
    const newLang = getLanguageFromURL();
    if (newLang !== currentLang) {
        currentLang = newLang;

        // Update active button
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            if (btn.dataset.lang === currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    currentSection = getCurrentSection();
    renderSection(currentSection);
    updateActiveNavLink();
    updateNavigationText();
});


function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.dataset.section;

            // Update URL and navigate
            updateURLWithLanguage(section);

            // Close mobile menu if it exists
            if (typeof window.closeMobileMenu === 'function') {
                window.closeMobileMenu();
            }
        });
    });

    // Also handle site title link
    const siteTitleLink = document.querySelector('.site-title-link');
    if (siteTitleLink) {
        siteTitleLink.addEventListener('click', (e) => {
            e.preventDefault();
            updateURLWithLanguage('journey');
        });
    }

    updateActiveNavLink();
}


function updateURLWithLanguage(section) {
    const url = new URL(window.location);
    url.searchParams.set('lang', currentLang);
    url.hash = section;
    window.history.pushState({}, '', url);

    // Manually trigger section change since we're using pushState
    currentSection = section;
    renderSection(currentSection);
    updateActiveNavLink();
    updateNavigationText(); // Keep hrefs in sync
}


function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.dataset.section === currentSection) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}


function updateNavigationText() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const section = link.dataset.section;
        if (content[currentLang].navigation && content[currentLang].navigation[section]) {
            link.textContent = content[currentLang].navigation[section];
        }
        // Update href to include language parameter
        link.href = `?lang=${currentLang}#${section}`;
    });

    // Update site title link
    const siteTitleLink = document.querySelector('.site-title-link');
    if (siteTitleLink) {
        siteTitleLink.href = `?lang=${currentLang}#journey`;
    }

    // Update UI labels
    updateUILabels();
}


function updateUILabels() {
    // Update hamburger button
    const hamburgerBtn = document.getElementById('hamburger-btn');
    if (hamburgerBtn) {
        hamburgerBtn.setAttribute('aria-label', content[currentLang].labels.toggleMenu);
    }

    // Update contact button
    const contactBtn = document.getElementById('contact-btn');
    if (contactBtn) {
        contactBtn.setAttribute('aria-label', content[currentLang].labels.contactMe);
        contactBtn.querySelector('.contact-btn-label').textContent = content[currentLang].labels.contactMe;
    }

    // Update mobile menu close button if it exists
    const closeBtn = document.querySelector('.mobile-menu-close');
    if (closeBtn) {
        closeBtn.setAttribute('aria-label', content[currentLang].labels.closeMenu);
    }
}


function getEmail() {
   
    const codes = [106, 97, 97, 97, 109, 101, 115, 46, 108, 102, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109];
    return String.fromCharCode(...codes);
}


function openEmailClient() {
    window.location.href = 'mailto:' + getEmail();
}


function initContactButton() {
    const contactBtn = document.getElementById('contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', openEmailClient);
    }
}


function initLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');

    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            if (lang !== currentLang) {
                currentLang = lang;

                // Update active button
                langButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Update URL with new language
                updateURLWithLanguage(currentSection);

                // Update navigation menu text
                updateNavigationText();
            }
        });
    });
}


function initMobileMenu() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenuWrapper = document.querySelector('.mobile-menu-wrapper');

    if (!hamburgerBtn || !mobileMenuWrapper) return;

    // Create close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'mobile-menu-close';
    closeBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
    `;
    closeBtn.setAttribute('aria-label', content[currentLang].labels.closeMenu);
    mobileMenuWrapper.insertBefore(closeBtn, mobileMenuWrapper.firstChild);

    // Close menu function
    function closeMenu() {
        hamburgerBtn.classList.remove('active');
        mobileMenuWrapper.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Toggle menu function
    function toggleMenu() {
        const isActive = hamburgerBtn.classList.contains('active');

        if (isActive) {
            closeMenu();
        } else {
            hamburgerBtn.classList.add('active');
            mobileMenuWrapper.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    // Expose close function globally for navigation links
    window.closeMobileMenu = closeMenu;

    // Event listeners
    hamburgerBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', closeMenu);
}


function renderSection(section) {
    const mainContent = document.getElementById('main-content');
    if (!mainContent) return;

    // Clear current content
    mainContent.innerHTML = '';

    // Update HTML lang attribute
    if (document.documentElement.lang !== currentLang) {
        document.documentElement.lang = currentLang;
        renderPrintResume();
    }

    // Update page title
    const sectionTitle = content[currentLang].navigation[section] || content[currentLang].navigation.journey;
    document.title = `James Lafa | ${sectionTitle}`;

    // Render appropriate section
    switch (section) {
        case 'journey':
            renderJourneySection(mainContent);
            break;
        case 'skills':
            renderSkillsSection(mainContent);
            break;
        case 'languages':
            renderLanguagesSection(mainContent);
            break;
        case 'books':
        case 'games':
            renderShelfSection(mainContent, section);
            break;
        default:
            renderJourneySection(mainContent);
    }
}


function renderHero(container) {
    const { hero, labels } = content[currentLang];
    const section = document.createElement('section');
    section.className = 'hero';
    section.innerHTML = `
        <div class="hero-content">
            <h2 class="hero-title"></h2>
            <p class="hero-subtitle"></p>
            <div class="hero-actions">
                <button class="btn btn-primary hero-contact"></button>
                <button class="btn print-btn"></button>
            </div>
        </div>
    `;
    section.querySelector('.hero-title').textContent = hero.title;
    section.querySelector('.hero-subtitle').textContent = hero.subtitle;

    const contactButton = section.querySelector('.hero-contact');
    contactButton.textContent = labels.contactMe;
    contactButton.addEventListener('click', openEmailClient);

    const printButton = section.querySelector('.print-btn');
    printButton.textContent = labels.printResume;
    printButton.addEventListener('click', () => window.print());

    addMountainScene(section);

    container.appendChild(section);
}


// Title and personal line, on an illustrated banner for the pages that have a scene
function renderPageHeader(container, section, name) {
    const { title, description } = content[currentLang][name];
    const header = createElement('div', 'page-header');
    header.appendChild(createElement('h2', 'section-title', title));
    header.appendChild(createElement('p', 'section-description', description));

    if (!scenes[name]) {
        section.appendChild(header);
        return;
    }

    const banner = createElement('div', 'page-banner');
    banner.innerHTML = scenes[name];
    banner.appendChild(header);
    container.appendChild(banner);

    if (name === 'languages') startSplitFlapBoard(banner);
}


function renderJourneySection(container) {
    renderHero(container);

    const section = document.createElement('section');
    section.className = 'timeline-section';

    const timelineContainer = document.createElement('div');
    timelineContainer.className = 'timeline-container';

    const timelineLine = document.createElement('div');
    timelineLine.className = 'timeline-line';

    const timelineEntries = document.createElement('div');
    timelineEntries.id = 'timeline-entries';
    timelineEntries.className = 'timeline-entries';

    timelineContainer.appendChild(timelineLine);
    timelineContainer.appendChild(timelineEntries);
    section.appendChild(timelineContainer);
    container.appendChild(section);

    renderTimeline();
}


// A card per group of skills, with a climbing hold for each of them
function createSkillRoutes({ subcategories }) {
    const wall = createElement('div', 'skill-cards');
    subcategories.forEach(({ name, items }) => {
        const route = createElement('article', 'skill-card');
        route.appendChild(createElement('h4', 'skill-card-name', name));
        const holds = createElement('ul', 'skill-holds');
        holds.append(...items.map(item => createElement('li', 'skill-hold', item)));
        route.appendChild(holds);
        wall.appendChild(route);
    });
    return wall;
}


function createSkillChips({ items }) {
    const chips = createElement('ul', 'skill-chips');
    chips.append(...items.map(item => createElement('li', 'skill-chip', item)));
    return chips;
}


function createCertificationCards({ subcategories }) {
    const emblems = {
        rescue: '<path d="M15 5h10v10h10v10H25v10H15V25H5V15h10z" fill="currentColor"/>',
        driving: '<circle cx="20" cy="20" r="14"/><circle cx="20" cy="20" r="4"/><path d="M6.5 17q13.5-5 27 0M17 23l-5 8M23 23l5 8"/>',
        climbing: '<path d="M4 34L16 10l7 13 4-6 9 17z"/>',
    };

    const cards = createElement('div', 'skill-cards skill-cards-three');
    subcategories.forEach(({ name, card: type, items }) => {
        const card = createElement('article', 'skill-card');
        const heading = createElement('div', 'skill-card-heading');
        heading.appendChild(createElement('h4', 'skill-card-name', name));
        heading.insertAdjacentHTML('beforeend', `<svg class="skill-card-emblem" viewBox="0 0 40 40" aria-hidden="true">${emblems[type]}</svg>`);
        card.appendChild(heading);

        const list = createElement('ul', 'skill-certifications');
        items.forEach(item => {
            const entry = createElement('li', 'skill-certification', item.name);
            if (item.note) entry.appendChild(createElement('p', 'skill-note', item.note));
            list.appendChild(entry);
        });
        card.appendChild(list);
        cards.appendChild(card);
    });
    return cards;
}


function renderSkillsSection(container) {
    const section = createElement('section', 'content-section skills-section');
    renderPageHeader(container, section, 'skills');

    const looks = { routes: createSkillRoutes, chips: createSkillChips, cards: createCertificationCards };
    content[currentLang].skills.categories.forEach(category => {
        section.appendChild(createElement('h3', 'skill-heading', category.name));
        section.appendChild(looks[category.look](category));
    });

    container.appendChild(section);
}


// A train ticket per language: its city from the banner, and the level as stops on a line
function createLanguageTicket(lang) {
    const ticket = createElement('article', 'ticket');

    const view = createElement('div', 'ticket-view');
    view.innerHTML = `
        <svg viewBox="-55 84 110 162" preserveAspectRatio="xMidYMax" aria-hidden="true">
            <rect x="-600" y="-200" width="1200" height="284" fill="#1d3a63"/>
            <rect x="-600" y="84" width="1200" height="162" fill="url(#dusk)"/>
            <use href="#city-${lang.city}" x="${-cityPositions[lang.city]}"/>
            <rect x="-600" y="243" width="1200" height="5" fill="#0c1f36"/>
        </svg>
    `;

    const details = createElement('div', 'ticket-details');
    const heading = createElement('div', 'ticket-heading');
    heading.appendChild(createElement('h3', 'ticket-name', lang.name));
    heading.appendChild(createElement('span', 'ticket-flag', lang.flag));
    details.appendChild(heading);
    details.appendChild(createElement('p', 'ticket-level', lang.level));

    const stops = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const reached = stops.indexOf(lang.stop);
    const line = createElement('ol', 'ticket-line');
    line.setAttribute('aria-hidden', 'true');
    line.style.setProperty('--reached', reached / (stops.length - 1));
    stops.forEach((stop, i) => {
        const item = createElement('li', 'ticket-stop', stop);
        if (i <= reached) item.classList.add('reached');
        if (i === reached) item.classList.add('current');
        line.appendChild(item);
    });
    details.appendChild(line);
    details.appendChild(createElement('p', 'ticket-note', lang.note));

    ticket.append(view, details);
    return ticket;
}


function renderLanguagesSection(container) {
    const section = createElement('section', 'content-section languages-section');
    renderPageHeader(container, section, 'languages');

    const tickets = createElement('div', 'tickets');
    tickets.append(...content[currentLang].languages.items.map(createLanguageTicket));
    section.appendChild(tickets);

    container.appendChild(section);
}


// Books and games: covers grouped by year
function createShelfCard(item) {
    const card = createElement('a', 'shelf-card');
    card.href = item.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';

    // The title right next to it already describes the cover
    const cover = createElement('img', 'shelf-cover');
    cover.src = item.image;
    cover.alt = '';
    card.appendChild(cover);

    const text = createElement('div', 'shelf-text');
    text.appendChild(createElement('h4', 'shelf-title', item.title));
    text.appendChild(createElement('p', 'shelf-creator', item.author || item.studio));
    if (item.description) text.appendChild(createElement('p', 'shelf-description', item.description));
    card.appendChild(text);

    return card;
}


function renderShelfSection(container, name) {
    const section = createElement('section', `content-section ${name}-section`);
    renderPageHeader(container, section, name);

    content[currentLang][name].years.forEach(({ year, items }) => {
        const [favourite, ...others] = items.map(createShelfCard);
        favourite.classList.add('shelf-favourite');

        const cards = createElement('div', 'shelf-cards');
        cards.append(...others);

        const shelf = createElement('div', 'shelf');
        shelf.append(favourite, cards);
        section.append(createElement('h3', 'shelf-year', year), shelf);
    });

    container.appendChild(section);
}


function renderTimeline() {
    const timelineContainer = document.getElementById('timeline-entries');
    if (!timelineContainer) return;

    const timelineData = content[currentLang].timeline;

    // Clear existing entries
    timelineContainer.innerHTML = '';

    // Create timeline entries
    timelineData.forEach((entry, index) => {
        const entryElement = createTimelineEntry(entry, index);
        timelineContainer.appendChild(entryElement);
    });
    timelineContainer.appendChild(createClosingScene());

    // Re-initialize scroll animations for new elements
    initScrollAnimations();
}


function createTimelineEntry(entry, index) {
    const entryDiv = document.createElement('div');

    // Check if this is a group entry
    if (entry.type === 'group') {
        return createGroupEntry(entry, index);
    }

    // Regular event entry (with optional category)
    const category = entry.category || 'work';
    entryDiv.className = `timeline-entry timeline-entry-${category}`;

    // Year badge (positioned on opposite side)
    const year = document.createElement('span');
    year.className = `timeline-year timeline-year-${category}`;
    year.textContent = entry.year;

    // Create timeline dot
    const dot = document.createElement('div');
    dot.className = `timeline-dot timeline-dot-${category}`;

    // Create timeline card
    const card = document.createElement('div');
    card.className = `timeline-card timeline-card-${category}`;

    // Title with optional logo
    const titleContainer = document.createElement('div');
    titleContainer.className = 'timeline-title-container';

    // If URL exists, wrap title and logo in a link
    if (entry.url) {
        const link = document.createElement('a');
        link.href = entry.url;
        link.className = 'timeline-link';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        const title = document.createElement('h2');
        title.className = 'timeline-title';
        title.textContent = entry.title;
        link.appendChild(title);

        if (entry.image) {
            const logo = document.createElement('img');
            logo.className = 'timeline-logo';
            logo.src = entry.image;
            logo.alt = `${entry.title} logo`;
            logo.loading = 'lazy';
            link.appendChild(logo);
        }

        titleContainer.appendChild(link);
    } else {
        const title = document.createElement('h2');
        title.className = 'timeline-title';
        title.textContent = entry.title;
        titleContainer.appendChild(title);

        if (entry.image) {
            const logo = document.createElement('img');
            logo.className = 'timeline-logo';
            logo.src = entry.image;
            logo.alt = `${entry.title} logo`;
            logo.loading = 'lazy';
            titleContainer.appendChild(logo);
        }
    }

    // Subtitle
    const subtitle = document.createElement('div');
    subtitle.className = 'timeline-subtitle';
    subtitle.textContent = entry.subtitle;

    // Description
    const description = document.createElement('p');
    description.className = 'timeline-description';
    description.textContent = entry.description;

    // Location
    const location = document.createElement('div');
    location.className = 'timeline-location';
    location.textContent = entry.location;

    // Assemble card
    card.appendChild(titleContainer);
    card.appendChild(subtitle);
    card.appendChild(description);
    card.appendChild(location);

    // Assemble entry
    entryDiv.appendChild(year);
    entryDiv.appendChild(dot);
    entryDiv.appendChild(card);

    return entryDiv;
}


function createClosingScene() {
    const scene = createElement('div', 'timeline-entry timeline-entry-closing');
    addMountainScene(scene, true);
    return scene;
}


function createGroupEntry(entry, index) {
    const category = entry.category || 'work';
    const entryDiv = document.createElement('div');
    entryDiv.className = `timeline-entry timeline-group-entry timeline-entry-${category}`;
    entryDiv.dataset.expanded = entry.collapsed === false ? 'true' : 'false';

    // Year badge (positioned on opposite side)
    const year = document.createElement('span');
    year.className = `timeline-year timeline-year-${category}`;
    year.textContent = entry.year;

    // Create timeline dot
    const dot = document.createElement('div');
    dot.className = `timeline-dot timeline-dot-group timeline-dot-${category}`;

    // Create group header card
    const headerCard = document.createElement('div');
    headerCard.className = `timeline-card timeline-group-header timeline-card-${category}`;

    // Title with optional logo
    const titleContainer = document.createElement('div');
    titleContainer.className = 'timeline-title-container';

    // If URL exists, wrap title and logo in a link
    if (entry.url) {
        const link = document.createElement('a');
        link.href = entry.url;
        link.className = 'timeline-link';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        const title = document.createElement('h2');
        title.className = 'timeline-title';
        title.textContent = entry.title;
        link.appendChild(title);

        if (entry.image) {
            const logo = document.createElement('img');
            logo.className = 'timeline-logo';
            logo.src = entry.image;
            logo.alt = `${entry.title} logo`;
            logo.loading = 'lazy';
            link.appendChild(logo);
        }

        titleContainer.appendChild(link);
    } else {
        const title = document.createElement('h2');
        title.className = 'timeline-title';
        title.textContent = entry.title;
        titleContainer.appendChild(title);

        if (entry.image) {
            const logo = document.createElement('img');
            logo.className = 'timeline-logo';
            logo.src = entry.image;
            logo.alt = `${entry.title} logo`;
            logo.loading = 'lazy';
            titleContainer.appendChild(logo);
        }
    }

    // Summary
    const summary = document.createElement('div');
    summary.className = 'timeline-group-summary';
    summary.textContent = entry.summary;

    // Combined expand button with item count
    const expandButton = document.createElement('button');
    expandButton.className = 'timeline-group-expand-btn';
    expandButton.setAttribute('aria-expanded', entryDiv.dataset.expanded);
    const positionLabel = entry.items.length > 1
        ? content[currentLang].labels.positions
        : content[currentLang].labels.position;
    expandButton.textContent = `${entry.items.length} ${positionLabel} • ${content[currentLang].labels.seeDetails}`;

    // Assemble header card
    headerCard.appendChild(titleContainer);
    headerCard.appendChild(summary);
    headerCard.appendChild(expandButton);

    // Create expandable items container
    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'timeline-group-items';

    // Create individual items
    entry.items.forEach((item, itemIndex) => {
        const itemCard = createGroupItemCard(item, itemIndex, category);
        itemsContainer.appendChild(itemCard);
    });

    // Create a wrapper for header and items to keep them together
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'timeline-group-content';
    contentWrapper.appendChild(headerCard);
    contentWrapper.appendChild(itemsContainer);

    // Assemble entry
    entryDiv.appendChild(year);
    entryDiv.appendChild(dot);
    entryDiv.appendChild(contentWrapper);

    // Add click handler to toggle expansion
    headerCard.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;

        const isExpanded = entryDiv.dataset.expanded === 'true';
        entryDiv.dataset.expanded = isExpanded ? 'false' : 'true';
        expandButton.setAttribute('aria-expanded', entryDiv.dataset.expanded);

        // Update button text
        const positionLabel = entry.items.length > 1
            ? content[currentLang].labels.positions
            : content[currentLang].labels.position;
        const actionLabel = isExpanded
            ? content[currentLang].labels.seeDetails
            : content[currentLang].labels.hideDetails;
        expandButton.textContent = `${entry.items.length} ${positionLabel} • ${actionLabel}`;
    });

    return entryDiv;
}


function createGroupItemCard(item, index, category = 'work') {
    const card = document.createElement('div');
    card.className = `timeline-card timeline-group-item-card timeline-card-${category}`;

    // Title with optional logo
    const titleContainer = document.createElement('div');
    titleContainer.className = 'timeline-title-container';

    // If URL exists, wrap title and logo in a link
    if (item.url) {
        const link = document.createElement('a');
        link.href = item.url;
        link.className = 'timeline-link';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';

        const title = document.createElement('h3');
        title.className = 'timeline-title timeline-title-small';
        title.textContent = item.title;
        link.appendChild(title);

        if (item.image) {
            const logo = document.createElement('img');
            logo.className = 'timeline-logo timeline-logo-small';
            logo.src = item.image;
            logo.alt = `${item.title} logo`;
            logo.loading = 'lazy';
            link.appendChild(logo);
        }

        titleContainer.appendChild(link);
    } else {
        const title = document.createElement('h3');
        title.className = 'timeline-title timeline-title-small';
        title.textContent = item.title;
        titleContainer.appendChild(title);

        if (item.image) {
            const logo = document.createElement('img');
            logo.className = 'timeline-logo timeline-logo-small';
            logo.src = item.image;
            logo.alt = `${item.title} logo`;
            logo.loading = 'lazy';
            titleContainer.appendChild(logo);
        }
    }

    // Subtitle
    const subtitle = document.createElement('div');
    subtitle.className = 'timeline-subtitle';
    subtitle.textContent = item.subtitle;

    // Location
    const location = document.createElement('div');
    location.className = 'timeline-location';
    location.textContent = item.location;

    // Assemble card
    card.appendChild(titleContainer);
    card.appendChild(subtitle);
    if (item.description) {
        const description = document.createElement('p');
        description.className = 'timeline-description';
        description.textContent = item.description;
        card.appendChild(description);
    }
    card.appendChild(location);

    return card;
}


function initScrollAnimations() {
    const entries = document.querySelectorAll('.timeline-entry');

    const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    entries.forEach(entry => {
        entry.classList.add('reveal');
        observer.observe(entry);
    });
}


// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');

    if (!backToTopBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    // Scroll to top when clicked
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Initialize back to top button
initBackToTop();


// Printable resume: built from content.js, newest job first. It is rendered ahead of
// printing so its images are loaded in time; only the email waits for the print itself.
function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    if (text) element.textContent = text;
    return element;
}


function createResumeImage(src, className) {
    const image = createElement('img', className);
    image.src = src;
    image.alt = '';
    return image;
}


function createResumeEntry(entry) {
    const article = createElement('article', `resume-entry resume-entry-${entry.category}`);

    if (entry.image) {
        article.appendChild(createResumeImage(entry.image, 'resume-entry-logo'));
    }

    const heading = createElement('div', 'resume-entry-heading');
    heading.appendChild(createElement('h3', 'resume-entry-title', entry.title));
    heading.appendChild(createElement('span', 'resume-entry-year', entry.year));
    article.appendChild(heading);

    const role = [entry.subtitle, entry.location].filter(Boolean).join(', ');
    if (role) article.appendChild(createElement('p', 'resume-entry-role', role));

    article.appendChild(createElement('p', 'resume-entry-text', entry.description || entry.summary));

    // Grouped positions are reduced to one line each
    if (entry.items) {
        const list = createElement('ul', 'resume-entry-items');
        entry.items.forEach(item => {
            // "Client for Accenture" is already listed under Accenture
            const client = item.title.replace(new RegExp(` \\S+ ${entry.title}$`), '');
            const line = createElement('li', 'resume-entry-item');
            line.appendChild(createElement('span', '', `${client}: ${item.subtitle}`));
            if (item.year !== entry.year) {
                line.appendChild(createElement('span', 'resume-entry-year', item.year));
            }
            list.appendChild(line);
        });
        article.appendChild(list);
    }

    return article;
}


function createResumeSection(title, children) {
    const section = createElement('section', 'resume-section');
    section.appendChild(createElement('h2', 'resume-section-title', title));
    children.forEach(child => section.appendChild(child));
    return section;
}


function createResumeRow(label, items) {
    const row = createElement('div', 'resume-row');
    row.appendChild(createElement('h3', 'resume-row-label', label));
    row.appendChild(createElement('p', '', items.map(item => item.name || item).join(', ')));
    return row;
}


function createResumeLanguage(lang) {
    const item = createElement('div', 'resume-language');
    item.appendChild(createElement('h3', 'resume-row-label', lang.name));

    // Only notes starting with a CEFR level (A1 to C2) add something to the level itself
    const level = /^[ABC][12]/.test(lang.note) ? `${lang.level} (${lang.note})` : lang.level;
    item.appendChild(createElement('p', '', level));

    const bar = createElement('div', 'resume-language-bar');
    const fill = createElement('div', 'resume-language-fill');
    fill.style.width = `${lang.proficiency}%`;
    bar.appendChild(fill);
    item.appendChild(bar);

    return item;
}


function renderPrintResume() {
    const { hero, highlights, labels, skills, languages, timeline } = content[currentLang];
    const resume = document.getElementById('print-resume');

    const header = createElement('header', 'resume-header');
    header.appendChild(createElement('h1', 'resume-name', 'James Lafa'));
    header.appendChild(createElement('p', 'resume-title', hero.title));
    header.appendChild(createElement('p', 'resume-contact resume-email'));
    header.appendChild(createElement('p', 'resume-contact', 'jameslafa.github.io'));

    const figures = createElement('div', 'resume-highlights');
    highlights.forEach(({ value, label }) => {
        const figure = createElement('div', 'resume-highlight');
        figure.appendChild(createElement('div', 'resume-highlight-value', value));
        figure.appendChild(createElement('div', '', label));
        figures.appendChild(figure);
    });

    const entries = timeline.filter(entry => entry.printable !== false);
    const entriesOf = category => entries.filter(entry => entry.category === category).map(createResumeEntry);

    const lifeSection = createResumeSection(labels.volunteeringEducation, entriesOf('life'));
    lifeSection.classList.add('resume-section-life');

    const skillSections = skills.categories.map(category => {
        if (category.subcategories) {
            return createResumeSection(category.name, category.subcategories.map(sub => createResumeRow(sub.name, sub.items)));
        }
        const tags = createElement('div', 'resume-tags');
        category.items.forEach(item => tags.appendChild(createElement('span', 'resume-tag', item)));
        return createResumeSection(category.name, [tags]);
    });

    const languageGrid = createElement('div', 'resume-languages');
    languages.items.forEach(lang => languageGrid.appendChild(createResumeLanguage(lang)));

    resume.replaceChildren(
        header,
        createElement('p', 'resume-summary', hero.subtitle),
        figures,
        createResumeSection(labels.experience, entriesOf('work')),
        lifeSection,
        ...skillSections,
        createResumeSection(languages.title, [languageGrid])
    );
}


// The title becomes the suggested PDF file name
let screenTitle = '';

window.addEventListener('beforeprint', () => {
    screenTitle = document.title;
    document.title = `James Lafa - ${content[currentLang].labels.resume}`;
    document.querySelector('.resume-email').textContent = getEmail();
});

window.addEventListener('afterprint', () => {
    document.title = screenTitle;
    document.querySelector('.resume-email').textContent = '';
});

window.addEventListener('load', renderPrintResume);
