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
    const validSections = ['journey', 'skills', 'languages', 'books'];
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
            renderBooksSection(mainContent);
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


function createSectionTitle(text) {
    const title = document.createElement('h2');
    title.className = 'section-title';
    title.textContent = text;
    return title;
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


// Skill items are either a plain string or { name, note }
function fillSkillItem(element, item) {
    if (typeof item === 'string') {
        element.textContent = item;
        return;
    }

    const name = document.createElement('div');
    name.className = 'skill-grid-item-name';
    name.textContent = item.name;
    element.appendChild(name);

    if (item.note) {
        const note = document.createElement('div');
        note.className = 'skill-grid-item-note';
        note.textContent = item.note;
        element.appendChild(note);
    }
}


function renderSkillsSection(container) {
    const section = document.createElement('section');
    section.className = 'content-section skills-section';
    section.appendChild(createSectionTitle(content[currentLang].skills.title));

    // Create categories container
    if (content[currentLang].skills?.categories) {
        const categoriesContainer = document.createElement('div');
        categoriesContainer.className = 'skills-categories';

        content[currentLang].skills.categories.forEach((category, index) => {
            const categoryCard = document.createElement('div');
            categoryCard.className = 'skill-category-card';

            // Category name
            const categoryName = document.createElement('h2');
            categoryName.className = 'skill-category-name';
            categoryName.textContent = category.name;
            categoryCard.appendChild(categoryName);

            // Check if this category has subcategories
            if (category.hasSubcategories && category.subcategories) {
                // Render subcategories as cards with lists
                const subcategoriesGrid = document.createElement('div');
                subcategoriesGrid.className = 'subcategories-grid';

                category.subcategories.forEach(subcategory => {
                    const subcategoryCard = document.createElement('div');
                    subcategoryCard.className = 'subcategory-card';

                    const subcategoryName = document.createElement('h3');
                    subcategoryName.className = 'subcategory-card-name';
                    subcategoryName.textContent = subcategory.name;
                    subcategoryCard.appendChild(subcategoryName);

                    const itemsList = document.createElement('ul');
                    itemsList.className = 'subcategory-items-list';

                    subcategory.items.forEach(item => {
                        const listItem = document.createElement('li');
                        listItem.className = 'subcategory-item';
                        fillSkillItem(listItem, item);
                        itemsList.appendChild(listItem);
                    });

                    subcategoryCard.appendChild(itemsList);
                    subcategoriesGrid.appendChild(subcategoryCard);
                });

                categoryCard.appendChild(subcategoriesGrid);
            } else {
                // Regular category without subcategories
                const itemsGrid = document.createElement('div');
                itemsGrid.className = 'skill-items-grid';

                category.items.forEach(item => {
                    const gridItem = document.createElement('div');
                    gridItem.className = 'skill-grid-item';

                    if (typeof item === 'string') {
                        gridItem.classList.add('skill-chip');
                    }
                    fillSkillItem(gridItem, item);

                    itemsGrid.appendChild(gridItem);
                });

                categoryCard.appendChild(itemsGrid);
            }

            categoriesContainer.appendChild(categoryCard);
        });

        section.appendChild(categoriesContainer);
    }

    container.appendChild(section);
}


function renderLanguagesSection(container) {
    const section = document.createElement('section');
    section.className = 'content-section languages-section';
    section.appendChild(createSectionTitle(content[currentLang].languages.title));

    // Create language cards container
    if (content[currentLang].languages?.items) {
        const cardsContainer = document.createElement('div');
        cardsContainer.className = 'language-cards';

        content[currentLang].languages.items.forEach(lang => {
            const card = document.createElement('div');
            card.className = 'language-card';

            // Flag
            const flag = document.createElement('div');
            flag.className = 'language-flag';
            flag.textContent = lang.flag;

            // Language name
            const name = document.createElement('h2');
            name.className = 'language-name';
            name.textContent = lang.name;

            // Level
            const level = document.createElement('div');
            level.className = 'language-level';
            level.textContent = lang.level;

            // Progress bar
            const progressContainer = document.createElement('div');
            progressContainer.className = 'language-progress-container';

            const progressBar = document.createElement('div');
            progressBar.className = 'language-progress-bar';
            progressBar.style.width = `${lang.proficiency}%`;

            progressContainer.appendChild(progressBar);

            // Note
            if (lang.note) {
                const note = document.createElement('div');
                note.className = 'language-note';
                note.textContent = lang.note;
                card.appendChild(flag);
                card.appendChild(name);
                card.appendChild(level);
                card.appendChild(progressContainer);
                card.appendChild(note);
            } else {
                card.appendChild(flag);
                card.appendChild(name);
                card.appendChild(level);
                card.appendChild(progressContainer);
            }

            cardsContainer.appendChild(card);
        });

        section.appendChild(cardsContainer);
    }

    container.appendChild(section);
}


function createBookCard(book) {
    const card = createElement('a', 'book-card');
    card.href = book.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';

    // The title right next to it already describes the cover
    const cover = createElement('img', 'book-cover');
    cover.src = book.image;
    cover.alt = '';
    card.appendChild(cover);

    const text = createElement('div', 'book-text');
    text.appendChild(createElement('h4', 'book-title', book.title));
    text.appendChild(createElement('p', 'book-author', book.author));
    card.appendChild(text);

    return card;
}


function renderBooksSection(container) {
    const { title, years } = content[currentLang].books;
    const section = createElement('section', 'content-section books-section');
    section.appendChild(createSectionTitle(title));

    years.forEach(({ year, items }) => {
        section.appendChild(createElement('h3', 'book-year', year));
        const cards = createElement('div', 'book-cards');
        items.forEach(book => cards.appendChild(createBookCard(book)));
        section.appendChild(cards);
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

    // Re-initialize scroll animations for new elements
    initScrollAnimations();
}


function createTimelineEntry(entry, index) {
    const entryDiv = document.createElement('div');

    // Check if this is a group entry
    if (entry.type === 'group') {
        return createGroupEntry(entry, index);
    }

    // Check if this is the closing scene
    if (entry.type === 'closing') {
        return createClosingEntry(entry);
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


function createClosingEntry(entry) {
    const entryDiv = document.createElement('div');
    entryDiv.className = 'timeline-entry timeline-entry-closing';

    const title = document.createElement('div');
    title.className = 'closing-title';
    title.textContent = entry.year;

    const contactButton = document.createElement('button');
    contactButton.className = 'btn btn-primary';
    contactButton.textContent = content[currentLang].labels.contactButton;
    contactButton.addEventListener('click', openEmailClient);

    entryDiv.appendChild(title);
    entryDiv.appendChild(contactButton);
    addMountainScene(entryDiv, true);

    return entryDiv;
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
        [...entry.items].reverse().forEach(item => {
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

    const entries = timeline.filter(entry => entry.type !== 'closing' && entry.printable !== false).reverse();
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
