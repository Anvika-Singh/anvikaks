
'use strict';

const data = window.archive;
const page = document.body.dataset.page;
const main = document.querySelector('main');


// ==================================================
// DOM HELPER FUNCTIONS
// ==================================================

const el = (tag, cls, text) => {
    const node = document.createElement(tag);

    if (cls) {
        node.className = cls;
    }

    if (text !== undefined) {
        node.textContent = text;
    }

    return node;
};


const link = (href, text, cls) => {
    const a = el('a', cls, text);
    a.href = href;

    return a;
};


const image = (src, alt) => {
    const img = el('img');

    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';

    return img;
};


// ==================================================
// NAVIGATION AND FOOTER
// ==================================================

function navigation() {
    const nav = el('nav', 'site-nav');
    nav.setAttribute('aria-label', 'Main navigation');

    for (const [key, label] of [
        ['home', 'Home'],
        ['projects', 'Projects'],
        ['gallery', 'Gallery'],
        ['games', 'Games']
    ]) {
        const active =
            key === page ||
            (key === 'gallery' && ['art', 'writing'].includes(page));

        const a = link(
            key === 'home' ? 'index.html' : key + '.html',
            label,
            'nav-link' + (active ? ' active' : '')
        );

        if (active) {
            a.setAttribute('aria-current', 'page');
        }

        // Standard navigation link
        if (key !== 'gallery') {
            nav.append(a);
            continue;
        }

        // Gallery dropdown
        const wrap = el('div', 'dropdown');
        const toggle = el('button', 'nav-toggle', ' ⌄');

        toggle.type = 'button';
        toggle.setAttribute('aria-label', 'Show gallery sections');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-controls', 'gallery-menu');

        const menu = el('div', 'dropdown-menu');

        menu.id = 'gallery-menu';
        menu.hidden = true;

        menu.append(
            link('art.html', 'Art'),
            link('writing.html', 'Writing')
        );

        // Close the dropdown
        const close = () => {
            menu.hidden = true;
            toggle.setAttribute('aria-expanded', 'false');
        };

        // Toggle the dropdown
        toggle.addEventListener('click', () => {
            menu.hidden = !menu.hidden;

            toggle.setAttribute(
                'aria-expanded',
                String(!menu.hidden)
            );
        });

        // Close when clicking outside the dropdown
        document.addEventListener('click', e => {
            if (!wrap.contains(e.target)) {
                close();
            }
        });

        // Close when pressing Escape
        wrap.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                close();
                toggle.focus();
            }
        });

        wrap.append(a, toggle, menu);
        nav.append(wrap);
    }

    document.querySelector('#site-header').append(nav);

    // Footer
    const footer = el('div', 'footer');

    footer.append(el('div', 'footer-rule'));

    const links = el('div', 'footer-links');

    for (const [name, url] of Object.entries(data.socials)) {
        links.append(
            url
                ? link(url, name)
                : el('span', 'unconfigured', name)
        );
    }

    footer.append(links);

    document.querySelector('#site-footer').append(footer);
}


// ==================================================
// REUSABLE PAGE COMPONENTS
// ==================================================

// Recent updates
function updates(target) {
    for (const item of data.updates) {
        const row = el('div', 'update-row');

        row.append(
            el('time', '', item.date),
            el('span', '', item.text)
        );

        target.append(row);
    }
}


// Page heading
function heading(title, desc) {
    const head = el('header', 'page-heading');

    head.append(
        el('span', 'eyebrow', 'The personal archive'),
        el('h1', '', title),
        el('p', '', desc)
    );

    main.append(head);
}


// Archive card
function card(item, kind) {
    const a = link(
        'entry.html?type=' + encodeURIComponent(kind) +
        '&id=' + encodeURIComponent(item.id),
        '',
        'archive-card'
    );

    a.append(
        image(item.image, item.title),
        el('span', 'category', item.category),
        el('h2', '', item.title),
        el('p', '', item.description)
    );

    return a;
}


// Filterable collection
function collection(kind, title, desc, categories) {
    heading(title, desc);

    const filter = el('div', 'filters');
    filter.setAttribute('aria-label', 'Filter entries');

    const grid = el('div', 'archive-grid');
    const buttons = [];

    function render(category) {
        grid.replaceChildren();

        const items = data[kind].filter(
            x => category === 'All' || x.category === category
        );

        for (const item of items) {
            grid.append(card(item, kind));
        }

        if (!items.length) {
            grid.append(
                el('p', 'empty', 'Nothing here yet.')
            );
        }

        for (const b of buttons) {
            b.setAttribute(
                'aria-pressed',
                String(b.textContent === category)
            );
        }
    }

    // Create a button for each category
    for (const category of ['All', ...categories]) {
        const b = el('button', 'filter', category);

        b.type = 'button';

        b.addEventListener('click', () => {
            render(category);
        });

        buttons.push(b);
        filter.append(b);
    }

    main.append(filter, grid);

    render('All');
}


// ==================================================
// INITIALIZE NAVIGATION
// ==================================================

navigation();


// ==================================================
// HOME PAGE
// ==================================================

if (page === 'home') {
    const dl = document.querySelector('#currently-list');

    // Currently section
    data.currently.forEach(([label, value], i) => {
        const row = el('div');

        const icon = el(
            'span',
            'current-icon',
            ['⚙', '♧', '✎', '✿', '♟'][i % 5]
        );

        icon.setAttribute('aria-hidden', 'true');

        row.append(
            icon,
            el('dt', '', label),
            el('dd', '', value)
        );

        dl.append(row);
    });

    // Recent updates
    updates(document.querySelector('#recent-updates'));

    // Hero image fade animation
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const hero = document.querySelector('.hero');
        const visual = document.querySelector('.hero-visual');

        let pending = false;

        const fade = () => {
            const amount = Math.max(
                0,
                Math.min(1, scrollY / hero.offsetHeight)
            );

            visual.style.opacity = String(1 - amount * 0.8);

            pending = false;
        };

        addEventListener(
            'scroll',
            () => {
                if (!pending) {
                    pending = true;
                    requestAnimationFrame(fade);
                }
            },
            { passive: true }
        );

        fade();
    }
}


// ==================================================
// PROJECTS PAGE
// ==================================================

else if (page === 'projects') {
    collection(
        'projects',
        'Projects',
        'Things built, investigated, and imagined.',
        [
            'Code',
            'Research / Robotics',
            'Clockwork',
            'Experiments'
        ]
    );
}


// ==================================================
// ART PAGE
// ==================================================

else if (page === 'art') {
    collection(
        'art',
        'Art',
        'A small exhibition of things seen and imagined.',
        []
    );
}


// ==================================================
// WRITING PAGE
// ==================================================

else if (page === 'writing') {
    collection(
        'writing',
        'Writing',
        'A literary archive of stories, poems, essays, and observations.',
        [
            'Creative',
            'Poetry',
            'Essay',
            'Commentary'
        ]
    );
}


// ==================================================
// GALLERY PAGE
// ==================================================

else if (page === 'gallery') {
    heading(
        'Gallery',
        'A collection of images and words.'
    );

    const grid = el('div', 'archive-grid');

    for (const [url, title, src, desc] of [
        [
            'art.html',
            'Art',
            'assets/images/art.webp',
            'Drawings, paintings, and visual studies.'
        ],
        [
            'writing.html',
            'Writing',
            'assets/images/cathedral.webp',
            'Creative writing, poetry, essays, and commentary.'
        ]
    ]) {
        const a = link(url, '', 'archive-card');

        a.append(
            image(src, title),
            el('h2', '', title),
            el('p', '', desc)
        );

        grid.append(a);
    }

    main.append(grid);
}


// ==================================================
// INDIVIDUAL ARCHIVE ENTRY PAGE
// ==================================================

else if (page === 'entry') {
    const params = new URLSearchParams(location.search);

    const kind = params.get('type');
    const id = params.get('id');

    const valid = ['projects', 'art', 'writing'].includes(kind);

    const item = valid
        ? data[kind].find(x => x.id === id)
        : null;

    // Entry does not exist
    if (!item) {
        heading(
            'Entry not found',
            'This piece may have moved.'
        );

        main.append(
            link('index.html', 'Return home', 'editorial-link')
        );
    }

    // Display the requested entry
    else {
        document.title = item.title + ' | Anvika Singh';

        main.append(
            link(kind + '.html', '← Back to ' + kind, 'back')
        );

        heading(item.title, item.description);

        main.append(image(item.image, item.title));
        main.lastChild.className = 'entry-cover';

        const article = el('article', 'reading');

        article.append(
            el('span', 'eyebrow', item.category)
        );

        // Article paragraphs
        for (const paragraph of item.body || []) {
            article.append(
                el('p', '', paragraph)
            );
        }

        // External links
        for (const itemLink of item.links || []) {
            if (/^(https?:\/\/|mailto:)/i.test(itemLink.url)) {
                const p = el('p');

                p.append(
                    link(
                        itemLink.url,
                        itemLink.label,
                        'editorial-link'
                    )
                );

                article.append(p);
            }
        }

        main.append(article);
    }
}


// ==================================================
// ABOUT PAGE
// ==================================================

else if (page === 'about') {
    heading(
        'About me',
        'An archive of things made and imagined.'
    );

    const article = el('article', 'reading clearfix');

    article.append(
        image(
            'assets/images/about.webp',
            'Candlelit still life'
        ),

        el(
            'p',
            '',
            'Hi, I’m Anvika, a student, builder, writer, and artist. ' +
            'I like working at the intersection of technology, art, and curiosity.'
        ),

        el(
            'p',
            '',
            'This is my space to collect the things I make, learn, ' +
            'and think about along the way.'
        )
    );

    article.firstChild.className = 'about-page-image';

    main.append(article);
}


// ==================================================
// UPDATES PAGE
// ==================================================

else if (page === 'updates') {
    heading(
        'As of late',
        'A small chronicle of additions to the archive.'
    );

    updates(main);
}


// ==================================================
// GAMES PAGE
// ==================================================

else if (page === 'games') {
    heading(
        'Games',
        'A cabinet of playable curiosities.'
    );

    const layout = el('div', 'game-layout');

    layout.append(
        image(
            'assets/images/games.webp',
            'Glass chess pieces'
        )
    );

    const panel = el('section');

    panel.append(
        el('h2', '', 'Three in a row'),
        el(
            'p',
            '',
            'A small two-player tic-tac-toe game. ' +
            'Take turns placing X and O.'
        )
    );

    const status = el('p', 'game-status');
    status.setAttribute('aria-live', 'polite');

    const board = el('div', 'game-board');
    board.setAttribute('aria-label', 'Tic-tac-toe board');


    // ----------------------------------------------
    // Game state
    // ----------------------------------------------

    let cells = [];
    let values = [];
    let turn = 'X';
    let finished = false;

    const wins = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]
    ];


    // ----------------------------------------------
    // Reset game
    // ----------------------------------------------

    function reset() {
        values = Array(9).fill('');
        turn = 'X';
        finished = false;

        status.textContent = 'X’s turn';

        cells.forEach((cell, i) => {
            cell.textContent = '';
            cell.disabled = false;

            cell.setAttribute(
                'aria-label',
                'Square ' + (i + 1) + ', empty'
            );
        });
    }


    // ----------------------------------------------
    // Create game board
    // ----------------------------------------------

    for (let i = 0; i < 9; i++) {
        const cell = el('button', 'game-cell');

        cell.type = 'button';

        cell.addEventListener('click', () => {
            // Ignore invalid moves
            if (finished || values[i]) {
                return;
            }

            // Place the current player's symbol
            values[i] = turn;
            cell.textContent = turn;

            cell.setAttribute(
                'aria-label',
                'Square ' + (i + 1) + ', ' + turn
            );

            cell.disabled = true;

            // Check for a winner
            if (wins.some(w => w.every(j => values[j] === turn))) {
                status.textContent = turn + ' wins!';
                finished = true;
            }

            // Check for a draw
            else if (values.every(Boolean)) {
                status.textContent = 'A draw.';
                finished = true;
            }

            // Switch players
            else {
                turn = turn === 'X' ? 'O' : 'X';
                status.textContent = turn + '’s turn';
            }

            // Disable the board when the game ends
            if (finished) {
                cells.forEach(c => {
                    c.disabled = true;
                });
            }
        });

        cells.push(cell);
        board.append(cell);
    }


    // ----------------------------------------------
    // Restart button
    // ----------------------------------------------

    const restart = el(
        'button',
        'plain-button',
        'Play again'
    );

    restart.type = 'button';
    restart.addEventListener('click', reset);

    panel.append(status, board, restart);

    layout.append(panel);
    main.append(layout);

    reset();
}
