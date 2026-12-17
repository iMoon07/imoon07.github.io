/* =============================================================================
   MESIN DAFTAR ARTIKEL / ARTICLE LISTING ENGINE
   Mengambil metadata artikel dari GitHub, menyaring, memaginasi, lalu
   menggambar kartu artikelnya.
   Fetches article metadata from GitHub, filters, paginates, then draws the
   article cards.

   Data sumber ada di js/blog-data.js, markup di blog.html.
   Source data lives in js/blog-data.js, markup in blog.html.
   ============================================================================= */
const FETCH_CONCURRENCY = 6;
const POSTS_PER_PAGE = 10;

const projectContainer = document.getElementById('project-container');
const catTitle = document.getElementById('cat-title');
const postCountEl = document.getElementById('post-count');
const paginationEl = document.getElementById('pagination');
const pageIndicatorEl = document.getElementById('pageIndicator');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const searchInput = document.getElementById('post-search');
const searchClearBtn = document.getElementById('search-clear');

/* ---------------------------------------------------------------- state
   State bersama: token render, halaman aktif, jumlah halaman.
   Shared state: render token, active page, total pages. */
let renderToken = 0;
let currentPage = 1;
let totalPages = 1;
let searchQuery = '';
let searchTimer = 0;

/* ---------------------------------------------------------------- project data
   Ambil metadata satu artikel: tanggal commit, bahasa, jumlah baca.
   Fetch one article metadata: commit date, language, reading time. */

// Derive the English-language raw URL from the source URL, avoiding double
// language suffixes (e.g. ssrf-en.md stays ssrf-en.md, not ssrf-en-en.md).
function deriveEnUrl(rawUrl) {
    if (!rawUrl) return null;
    const targetSuffix = '-en.md';
    if (rawUrl.endsWith(targetSuffix)) return rawUrl;
    const base = rawUrl.replace(/(?:-[a-z]{2})?\.md$/i, '.md');
    return base.replace(/\.md$/, targetSuffix);
}
async function fetchProjectData(project) {
    // STRICT: Skip project yang tidak punya id
    if (!project || !project.id || typeof project.id !== 'string' || project.id.trim() === '') {
        console.warn('Project di-skip (tidak punya id yang valid):', project);
        return project;
    }
    // (cache disabled for testing)
    project.hasFetched = true;

    const fetchSingle = async (url) => {
        if (!url) return null;

        // Timeout supaya request yang menggantung tidak membuat halaman kosong selamanya
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);

        try {
            const response = await fetch(url, { signal: controller.signal });
            // Jangan tangkap halaman error GitHub (404 dll) sebagai konten artikel.
            if (!response.ok) return null;
            const text = await response.text();
            
            const lastModified = response.headers.get('Last-Modified');
            let date = lastModified ? new Date(lastModified).getTime() : 0;

            let cleanedForTitle = text.replace(/```[\s\S]*?```/g, '');
            let titleMatch = cleanedForTitle.match(/<title>(.*?)<\/title>/i) || cleanedForTitle.match(/^#\s+(.+)/m) || cleanedForTitle.match(/<h1[^>]*>(.*?)<\/h1>/i);
            let title = titleMatch ? titleMatch[1].replace(/<[^>]*>?/gm, '').trim() : "Project Security";

            let body = text
                .replace(/```[\s\S]*?```/g, '')
                .replace(/^#{1,6}.*$/gm, '')
                .replace(/^\[.*\]\(.*\)\s*$/gm, '')
                .replace(/^[^\w\s]*\s*\[.*\]\(.*\)\s*$/gm, '')
                .replace(/^!\[.*\]\(.*\)\s*$/gm, '')
                .replace(/^\|.*/gm, '')
                .replace(/^---+$/gm, '')
                .replace(/^>\s*/gm, '')
                .replace(/﷽/g, '');
            let paragraphs = body.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
            let collected = '';
            for (const p of paragraphs) {
                if (collected.length >= 1000) break;
                collected += (collected ? ' ' : '') + p;
            }
            let firstPara = collected;
            let descRaw = firstPara
                .replace(/\n/g, ' ')
                .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')  // Remove markdown links
                .replace(/<[^>]*>?/gm, '')  // Remove HTML tags
                .replace(/\*\*([^*]+)\*\*/g, '$1')  // Remove bold
                .replace(/\*([^*]+)\*/g, '$1')  // Remove italic
                .replace(/`([^`]+)`/g, '$1')  // Remove code
                .replace(/\s+/g, ' ')
                .trim();

            let desc = descRaw
                ? (descRaw.length > 240
                    ? descRaw.slice(0, 240).replace(/\s+\S*$/, '') + '…'
                    : descRaw)
                : "No description available.";

            return { title, desc, date, text };
        } catch (err) {
            return null;
        } finally {
            clearTimeout(timer);
        }
    };

    const idData = await fetchSingle(project.rawUrl);
    let derivedUrlEn = project.rawUrlEn || deriveEnUrl(project.rawUrl);
    const enData = derivedUrlEn ? await fetchSingle(derivedUrlEn) : null;

    if (idData) {
        project.titleId = idData.title;
        project.descId = idData.desc;

        // Tanggal tampilan = publishedDate > lastEditedDate > tanggal file di GitHub
        const baseDate = project.publishedDate || project.lastEditedDate || (idData.date ? new Date(idData.date) : null);
        project.sortDate = baseDate ? new Date(baseDate).getTime() : 0;

        let formatterEn = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
        project.displayDateEn = baseDate ? formatterEn.format(new Date(baseDate)) : "Unknown Date";
        let formatterId = new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
        project.displayDateId = baseDate ? formatterId.format(new Date(baseDate)) : "Tanggal Tidak Diketahui";

        
    let foundImgUrl = null;
    let allImages = [];

    const mdImgRegex = /!\[[^\]]*\]\\?\((.*?)\\?\)/gi;
    let match;

    while ((match = mdImgRegex.exec(idData.text)) !== null) {
        allImages.push(match[1]);
    }

    const htmlImgRegex = /<img[^>]*src=["']([^"']+)["']/gi;

    while ((match = htmlImgRegex.exec(idData.text)) !== null) {
        if (!match[1].startsWith('/loadImage')) {
            allImages.push(match[1]);
        }
    }

    for (let img of allImages) {
        let lowerImg = img.toLowerCase();
        if (!lowerImg.includes('shields.io') && !lowerImg.includes('badge') && !lowerImg.includes('actions/workflows') && !lowerImg.includes('travis-ci')) {
            foundImgUrl = img;
            break;
        }
    }
        
        if (foundImgUrl && !foundImgUrl.startsWith('http')) {
            let basePath = project.rawUrl.substring(0, project.rawUrl.lastIndexOf('/') + 1);
            foundImgUrl = basePath + foundImgUrl;
        }
        
        const fallbackSvg = (txt) => `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='300' viewBox='0 0 600 300'%3E%3Crect fill='%23161b22' width='600' height='300'/%3E%3Ctext fill='%23c9d1d9' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24'%3E${encodeURIComponent(txt)}%3C/text%3E%3C/svg%3E`;
        project.image = foundImgUrl || fallbackSvg(project.titleId);
    } else {
        project.titleId = "Error";
        project.descId = "Failed to load.";
        project.sortDate = 0;
        project.displayDateEn = "Unknown Date";
        project.displayDateId = "Tanggal Tidak Diketahui";
        project.image = `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='300' viewBox='0 0 600 300'%3E%3Crect fill='%23161b22' width='600' height='300'/%3E%3Ctext fill='%23c9d1d9' x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24'%3EError%3C/text%3E%3C/svg%3E`;
    }

    if (enData) {
        project.titleEn = enData.title;
        project.descEn = enData.desc;
    } else {
        project.titleEn = project.titleId;
        project.descEn = project.descId;
    }

    return project;
}

/* ---------------------------------------------------------------- card markup
   Bentuk markup kartu artikel dan rapikan nama kategori.
   Article card markup and readable category names. */
function formatCategory(category) {
    return String(category)
        .split('-')
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
}

function postCardHtml(project, index) {
    let isId = (window.currentLang === 'id');
    let title = isId ? project.titleId : project.titleEn;
    let desc = isId ? project.descId : project.descEn;
    let postUrl = `read.html?post=${project.id}${isId ? '' : '&lang=en'}`;

    let tagsHtml = '';
    if (project.tags && project.tags.length > 0) {
        tagsHtml = '<div class="post-tags">';
        project.tags.forEach(tag => {
            tagsHtml += `<span class="tag-badge" onclick="renderProjects('all', '${escapeHtml(tag)}')">${escapeHtml(tag)}</span>`;
        });
        tagsHtml += '</div>';
    }

    // Post pertama jadi lead (gambar lebih besar), post lain memakai layout yang sama
    let postClass = index === 0 ? 'post-item post-lead' : 'post-item';

    return `
        <article class="${postClass}">
            <a class="post-media" href="${postUrl}" tabindex="-1" aria-hidden="true">
                <img src="${escapeHtml(project.image)}" alt="" loading="lazy" onerror="this.onerror=null; this.src='data:image/svg+xml;charset=UTF-8,%3Csvg xmlns=\\'http://www.w3.org/2000/svg\\' width=\\'600\\' height=\\'300\\' viewBox=\\'0 0 600 300\\'%3E%3Crect fill=\\'%23161b22\\' width=\\'600\\' height=\\'300\\'/%3E%3Ctext fill=\\'%23c9d1d9\\' x=\\'50%25\\' y=\\'50%25\\' dominant-baseline=\\'middle\\' text-anchor=\\'middle\\' font-family=\\'sans-serif\\' font-size=\\'24\\'%3ENo Image%3C/text%3E%3C/svg%3E'">
            </a>

            <div class="post-body">
                <div class="post-meta">
                    <span class="post-date">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        ${isId ? project.displayDateId : project.displayDateEn}
                    </span>

                    ${tagsHtml}
                </div>

                <h2 class="post-title">
                    <a href="${escapeHtml(postUrl)}">${escapeHtml(title)}</a>
                </h2>

                <p class="post-desc">${escapeHtml(desc)}</p>

                <a class="post-more" href="${escapeHtml(postUrl)}">
                    ${isId ? "Baca Selanjutnya" : "Continue Reading"}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
                </a>
            </div>
        </article>
    `;
}

// Jalankan task dengan batas konkurensi supaya tidak membanjiri jaringan
/* ---------------------------------------------------------------- helpers
   Batas konkurensi request, tanggal artikel, dan urutan.
   Request concurrency limit, article date, and ordering. */

/* Escape teks sebelum masuk ke innerHTML.
   Escape text before it goes into innerHTML. */
function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

/* Query pencarian dibersihkan: tag HTML dibuang, panjang dibatasi.
   The search query is cleaned: HTML tags dropped, length capped. */
function sanitizeQuery(value) {
    return String(value == null ? '' : value)
        .replace(/<[^>]*>?/g, '')
        .replace(/[<>&"']/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80);
}

async function mapLimit(items, limit, worker) {
    let index = 0;

    async function runner() {
        while (index < items.length) {
            const current = index++;
            await worker(items[current]);
        }
    }

    const runners = [];
    const count = Math.min(limit, items.length);
    for (let i = 0; i < count; i++) runners.push(runner());
    await Promise.all(runners);
}

// Tanggal acuan sebuah post: publishedDate > lastEditedDate > tanggal file di GitHub
function postDate(project) {
    if (project.publishedDate) {
        const published = new Date(project.publishedDate).getTime();
        if (!isNaN(published)) return published;
    }
    if (project.lastEditedDate) {
        const edited = new Date(project.lastEditedDate).getTime();
        if (!isNaN(edited)) return edited;
    }
    return project.sortDate || 0;
}

// Urut dari post terbaru ke yang terlama
function sortByNewest(list) {
    return list.sort((a, b) => {
        const diff = postDate(b) - postDate(a);
        if (diff !== 0) return diff;
        return String(a.id).localeCompare(String(b.id));
    });
}

function renderPagination() {
    if (!paginationEl || !pageIndicatorEl) return;

    paginationEl.hidden = totalPages <= 1;

    if (totalPages <= 1) {
        return;
    }

    if (pageIndicatorEl) {
        pageIndicatorEl.textContent = `${currentPage} / ${totalPages}`;
    }

    if (prevPageBtn) prevPageBtn.disabled = currentPage === 1;
    if (nextPageBtn) nextPageBtn.disabled = currentPage === totalPages;
}

function updatePostCount(total) {
    if (!postCountEl) return;
    const label = total === 1 ? 'article' : 'articles';
    postCountEl.textContent = `${total.toLocaleString('en-US')} ${label}`;
}

function goToPage(page) {
    if (page < 1 || page > totalPages || page === currentPage) return;

    // Scroll balik ke daftar artikel supaya halaman baru langsung terlihat
    const list = document.getElementById('project-container');
    if (list) {
        const top = list.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: top, behavior: 'smooth' });
    }

    renderProjects(window.currentCategory, window.currentTag, page);
}

/* ---------------------------------------------------------------- render list
   Ambil data halaman ini, saring, lalu gambar daftar artikel.
   Fetch this page data, filter it, then draw the article list. */
async function renderProjects(initialCategory, initialTag = null, page = 1, skipFilterRender = false) {
    const token = ++renderToken;
    let isId = (window.currentLang === 'id');
    window.currentCategory = initialCategory;
    window.currentTag = initialTag;

    // Update category title
    if (searchQuery) catTitle.textContent = isId ? `Cari: "${searchQuery}"` : `Search: "${searchQuery}"`;
    else if (initialTag) catTitle.textContent = `Tag: ${initialTag}`;
    else if (initialCategory && initialCategory !== 'all') catTitle.textContent = formatCategory(initialCategory);
    else catTitle.textContent = "Latest posts";

    updateFilterState(initialCategory, initialTag);

    // Tabel filter digambar ulang supaya item aktif tetap terlihat di posisi yang benar.
    // Lewati saat ini cuma pencarian, biar mengetik nggak membangun ulang semua tab.
    // Redraw the filter tabs so the active item stays in place. Skipped while only
    // searching, so typing does not rebuild every tab.
    if (!skipFilterRender) {
        renderCategories();
        renderTags();
    }

    let list = myProjects.slice();

    // Filter by category
    if (initialCategory !== 'all') {
        list = list.filter(project =>
            project.category && String(project.category).trim().toLowerCase() === initialCategory
        );
    }

    // Filter by tag
    if (initialTag) {
        list = list.filter(project =>
            project.tags && project.tags.some(t => t.toLowerCase() === initialTag.toLowerCase())
        );
    }

    // Filter by search query, judul artikel saja
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        list = list.filter(project => {
            const title = String(project.title || project.id).toLowerCase();
            return title.includes(query);
        });
    }

    // Urut dari post terbaru ke yang terlama (metadata sudah cukup, tanpa fetch)
    sortByNewest(list);

    // Pagination
    totalPages = Math.max(1, Math.ceil(list.length / POSTS_PER_PAGE));
    currentPage = Math.min(Math.max(1, page), totalPages);
    updatePostCount(list.length);
    renderPagination();

    if (list.length === 0) {
        const noDataText = searchQuery
            ? (isId ? `Tidak ada artikel yang cocok dengan "${searchQuery}".` : `No articles match "${searchQuery}".`)
            : (isId ? "Belum ada tulisan di kategori/tag ini." : "No articles found for this category/tag.");

        // Teks masuk lewat textContent, jadi query yang diketik user tidak jadi HTML
        const empty = document.createElement('p');
        const note = document.createElement('i');
        note.textContent = noDataText;
        empty.appendChild(note);
        projectContainer.replaceChildren(empty);
        return;
    }

    const start = (currentPage - 1) * POSTS_PER_PAGE;
    const pageItems = list.slice(start, start + POSTS_PER_PAGE);

    // Placeholder tanpa teks "loading" selama data halaman ini diambil
    projectContainer.innerHTML = `
        <div class="post-skeleton" aria-hidden="true">
            <div class="skeleton-media"></div>
            <div class="skeleton-body">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>`;

    // Hanya data halaman ini yang diambil, jadi tetap ringan walau artikelnya banyak
    await mapLimit(pageItems, FETCH_CONCURRENCY, project => fetchProjectData(project));
    if (token !== renderToken) return;

    projectContainer.innerHTML = pageItems.map((project, index) => postCardHtml(project, index)).join('');
}

/* ---------------------------------------------------------------- filters
   Filter kategori dan tag, plus menu "+N" untuk sisanya.
   Category and tag filters, plus the "+N" menu for the rest. */
function updateFilterState(category, tag) {
    document.querySelectorAll('.blog-tab[data-cat]').forEach(tab => {
        const active = !tag && tab.dataset.cat === category;
        tab.classList.toggle('is-active', active);
    });

    document.querySelectorAll('.blog-tab[data-tag]').forEach(tab => {
        const current = tag || '';
        tab.classList.toggle('is-active', tab.dataset.tag === current);
    });

    document.querySelectorAll('.filter-menu-item[data-cat]').forEach(item => {
        item.classList.toggle('is-active', !tag && item.dataset.cat === category);
    });

    document.querySelectorAll('.filter-menu-item[data-tag]').forEach(item => {
        item.classList.toggle('is-active', (tag || '') === item.dataset.tag);
    });
}

// Jumlah filter yang tampil sebelum sisanya masuk ke menu "+N"
function filterLimit() {
    return window.innerWidth < 700 ? 3 : 5;
}

// Bagi daftar filter: yang tampil langsung, sisanya disembunyikan di menu dropdown
function splitFilters(items) {
    const limit = filterLimit();
    const visible = items.slice(0, limit);
    const hidden = items.slice(limit);
    return { visible, hidden };
}

function closeFilterMenus() {
    document.querySelectorAll('.filter-menu').forEach(menu => {
        menu.hidden = true;
    });
    document.querySelectorAll('.filter-more').forEach(btn => {
        btn.setAttribute('aria-expanded', 'false');
    });
}

function buildFilterMenu(items) {
    const wrap = document.createElement('span');
    wrap.className = 'filter-more-wrap';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-more';
    button.textContent = `+${items.length}`;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Show more filters');

    const menu = document.createElement('div');
    menu.className = 'filter-menu';
    menu.hidden = true;

    items.forEach(item => {
        const link = document.createElement('a');
        link.href = '#';
        link.className = 'filter-menu-item' + (item.active ? ' is-active' : '');
        link.textContent = item.label;
        if (item.dataset) {
            Object.keys(item.dataset).forEach(key => {
                link.setAttribute(`data-${key}`, item.dataset[key]);
            });
        }
        link.addEventListener('click', event => {
            event.preventDefault();
            closeFilterMenus();
            item.onClick();
        });
        menu.appendChild(link);
    });

    button.addEventListener('click', event => {
        event.stopPropagation();
        const open = menu.hidden;
        closeFilterMenus();
        menu.hidden = !open;
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    button.addEventListener('touchend', event => {
        event.stopPropagation();
        const open = menu.hidden;
        closeFilterMenus();
        menu.hidden = !open;
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
    }, { passive: false });

    wrap.appendChild(button);
    wrap.appendChild(menu);
    return wrap;
}

// Render satu baris filter: beberapa item langsung, sisanya di dropdown
function renderFilterGroup(container, items, drawerMode) {
    if (!container) return;

    container.innerHTML = '';
    const isDrawer = !!drawerMode || container.id === 'cat-nav-mobile' || container.id === 'tag-nav-mobile';
    const { visible, hidden } = isDrawer ? { visible: items, hidden: [] } : splitFilters(items);

    visible.forEach(item => {
        const link = document.createElement('a');
        link.href = '#';
        link.className = (isDrawer ? 'blog-index-link' : 'blog-tab') + (item.active ? ' is-active' : '');
        link.textContent = item.label;
        if (item.dataset) {
            Object.keys(item.dataset).forEach(key => {
                link.setAttribute(`data-${key}`, item.dataset[key]);
            });
        }
        link.addEventListener('click', event => {
            event.preventDefault();
            if (isDrawer && typeof closeBlogIndexDrawer === 'function') closeBlogIndexDrawer();
            item.onClick();
        });
        container.appendChild(link);
    });

    if (!isDrawer && hidden.length) {
        container.appendChild(buildFilterMenu(hidden));
    }
}

/* ---------------------------------------------------------------- filter groups
   Gambar baris filter kategori dan tag beserta status aktif.
   Draw the category and tag filter rows with their active state. */
function renderCategories() {
    const catNav = document.getElementById('cat-nav-container');
    if (!catNav) return;

    // Collect every category used by the projects
    const allCategories = [];
    const categorySet = new Set();
    sortByNewest(myProjects.slice()).forEach(project => {
        const cat = project.category ? String(project.category).trim().toLowerCase() : '';
        if (cat && !categorySet.has(cat)) {
            categorySet.add(cat);
            allCategories.push(cat);
        }
    });

    const items = [{
        label: 'All posts',
        active: !window.currentTag && (!window.currentCategory || window.currentCategory === 'all'),
        dataset: { cat: 'all' },
        onClick: () => renderProjects('all')
    }];

    allCategories.slice(0, 7).forEach(category => {
        items.push({
            label: formatCategory(category),
            active: !window.currentTag && window.currentCategory === category,
            dataset: { cat: category },
            onClick: () => renderProjects(category)
        });
    });

    renderFilterGroup(catNav, items);
    var catMobile = document.getElementById('cat-nav-mobile');
    if (catMobile) renderFilterGroup(catMobile, items, true);
}

function renderTags() {
    const tagNav = document.getElementById('tag-nav-container');
    if (!tagNav) return;

    const allTags = [];
    const tagSet = new Set();
    sortByNewest(myProjects.slice()).forEach(project => {
        if (project.tags) {
            project.tags.forEach(tag => {
                const t = String(tag).trim();
                if (t && !tagSet.has(t)) {
                    tagSet.add(t);
                    allTags.push(t);
                }
            });
        }
    });

    const items = []; // tags only, no All

    allTags.forEach(tag => {
        items.push({
            label: `#${tag}`,
            active: window.currentTag === tag,
            dataset: { tag: tag },
            onClick: () => renderProjects('all', tag)
        });
    });

    renderFilterGroup(tagNav, items);
    var tagMobile = document.getElementById('tag-nav-mobile');
    if (tagMobile) renderFilterGroup(tagMobile, items, true);
}

function renderTagsClear() {
    closeFilterMenus();
    renderProjects('all', null);
}

/* ---------------------------------------------------------------- search
   Pencarian judul artikel, diketik langsung dan digabung dengan filter lain.
   Article title search, typed live and combined with the other filters. */
function applySearch(value) {
    searchQuery = sanitizeQuery(value);
    if (searchClearBtn) searchClearBtn.hidden = !searchQuery;
    renderProjects(window.currentCategory || 'all', window.currentTag || null, 1, true);
}

function setupSearch() {
    if (!searchInput) return;

    searchInput.addEventListener('input', () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => applySearch(searchInput.value), 120);
    });

    searchInput.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        searchInput.value = '';
        applySearch('');
    });

    if (searchClearBtn) {
        searchClearBtn.addEventListener('click', () => {
            searchInput.value = '';
            applySearch('');
            searchInput.focus();
        });
    }
}

/* ---------------------------------------------------------------- start
    Pasang tombol halaman, muat data, lalu render pertama.
    Hook up the page buttons, load the data, then render the first page. */
async function initEngine() {
    setupSearch();

    // Tabs kategori & tag langsung muncul dari metadata, tanpa perlu fetch
    renderCategories();
    renderTags();

    await renderProjects('all');
}

// Tombol previous / next
if (prevPageBtn) {
    prevPageBtn.addEventListener('click', () => goToPage(currentPage - 1));
}

if (nextPageBtn) {
    nextPageBtn.addEventListener('click', () => goToPage(currentPage + 1));
}

// Tutup dropdown filter saat klik di luar
document.addEventListener('click', closeFilterMenus);
document.addEventListener('keydown', event => {
    var cmd = document.getElementById('blog-command');
    if (cmd && !cmd.hidden) return; // handled by command palette
    if (event.key === 'Escape') closeFilterMenus();
});

// Jumlah filter yang tampil menyesuaikan lebar layar
let resizeTimer = null;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        renderCategories();
        renderTags();
        renderPagination();
    }, 200);
});

// Initialize application
window.blogReady = initEngine();

/* ---------------------------------------------------------------- command palette (Ctrl+K)
   Quick post search like Docs (title/category/tags). Bottom nav not affected. */
function setupBlogCommand() {
    var cmd = document.getElementById('blog-command');
    var input = document.getElementById('blog-command-input');
    var results = document.getElementById('blog-command-results');
    if (!cmd || !input || !results || typeof myProjects === 'undefined') return;
    var active = -1;

    function esc(s) {
        return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
    }
    function _open() {
        cmd.hidden = false; cmd.setAttribute('aria-hidden', 'false');
        input.value = ''; active = -1; render('');
        setTimeout(function () { try{input.focus();}catch(_){} }, 0);
    }
    function _close() {
        if (cmd.hidden) return;
        cmd.hidden = true; cmd.setAttribute('aria-hidden', 'true'); active = -1;
    }
    function open(){ if (window.__blogCmdOpen && window.__blogCmdOpen !== open) { window.__blogCmdOpen(); active=-1; render(''); } else _open(); }
    function close(){ if (window.__blogCmdClose && window.__blogCmdClose !== close) window.__blogCmdClose(); else _close(); active=-1; }
    function ranked(query) {
        var q = String(query || '').trim().toLowerCase();
        var list = myProjects.slice();
        if (q) {
            list = list.map(function (p) {
                var title = String(p.title || p.id || '').toLowerCase();
                var cat = String(p.category || '').toLowerCase();
                var tags = (p.tags || []).join(' ').toLowerCase();
                var score = 0;
                if (title.indexOf(q) !== -1) score += 4;
                if (tags.indexOf(q) !== -1) score += 2;
                if (cat.indexOf(q) !== -1) score += 1;
                return { p: p, score: score };
            }).filter(function (x) { return x.score > 0; }).sort(function (a,b){ return b.score-a.score; }).map(function (x){ return x.p; });
        }
        return list.slice(0, 14);
    }
    function render(query) {
        var q = String(query || '').trim();
        var items = ranked(q);
        if (!items.length) {
            results.innerHTML = '<div class="blog-command-empty">' + (q ? 'No posts for “' + esc(q) + '”.' : 'Type to search posts.') + '</div>';
            active = -1; return;
        }
        results.innerHTML = items.map(function (p, i) {
            var meta = [p.category ? formatCategory(p.category) : '', (p.tags && p.tags[0]) ? '#' + p.tags[0] : ''].filter(Boolean).join(' · ');
            return '<a class="blog-command-item' + (i===active?' is-active':'') + '" role="option" data-i="' + i + '" href="read.html?post=' + encodeURIComponent(p.id) + '" aria-selected="' + (i===active) + '">' +
                '<span><span class="title">' + esc(p.title || p.id) + '</span>' + (p.tags && p.tags.length ? '<span class="snippet">' + esc(p.tags.slice(0,4).map(function(t){return '#'+t;}).join(' ')) + '</span>' : '') + '</span>' +
                '<span class="meta">' + esc(meta) + '</span></a>';
        }).join('');
        results.querySelectorAll('.blog-command-item').forEach(function (el) {
            el.addEventListener('mousemove', function () {
                active = Number(el.getAttribute('data-i')) || 0;
                results.querySelectorAll('.blog-command-item').forEach(function (x, i) { x.classList.toggle('is-active', i===active); x.setAttribute('aria-selected', i===active); });
            });
            el.addEventListener('click', function () { close(); });
        });
    }
    window.__blogCmdRender = render;
    input.addEventListener('input', function () { active = -1; render(input.value); });
    input.addEventListener('keydown', function (e) {
        var items = results.querySelectorAll('.blog-command-item');
        if (e.key === 'ArrowDown') { e.preventDefault(); if (items.length) { active = Math.min(items.length-1, active+1); render(input.value); items[active] && items[active].scrollIntoView({block:'nearest'}); } }
        else if (e.key === 'ArrowUp') { e.preventDefault(); if (items.length) { active = Math.max(0, active-1); render(input.value); items[active] && items[active].scrollIntoView({block:'nearest'}); } }
        else if (e.key === 'Enter' && active >= 0 && items[active]) { /* let link navigate */ }
        else if (e.key === 'Escape') { e.preventDefault(); close(); }
    });
    cmd.addEventListener('click', function (e) { if (e.target && e.target.hasAttribute('data-close-blog-cmd')) close(); });
    // Ctrl/Cmd+K handled by early capture handler (window.__blogCmdToggle)
    // Ctrl+K hint/button opens palette; inline search tetap untuk filter judul di halaman
    [document.getElementById('blog-cmd-open'), document.querySelector('.blog-search-kbd')].filter(Boolean).forEach(function (el) {
        if (el._blogCmd) return; el._blogCmd = true;
        el.addEventListener('click', function(e){ e.preventDefault(); e.stopPropagation(); open(); });
    });
}

/* Blog Index drawer (mobile menu: Home/Blog/Docs/About + Category + Tags), like References menu. */
function openBlogIndexDrawer() {
    var d = document.getElementById('blog-index-drawer'); if (!d) return;
    d.hidden = false; d.setAttribute('aria-hidden','false');
    var b = document.getElementById('blog-menu-open'); if (b) b.setAttribute('aria-expanded','true');
}
function closeBlogIndexDrawer() {
    var d = document.getElementById('blog-index-drawer'); if (!d) return;
    d.hidden = true; d.setAttribute('aria-hidden','true');
    var b = document.getElementById('blog-menu-open'); if (b) b.setAttribute('aria-expanded','false');
}
function setupBlogIndexDrawer() {
    if (window.__blogDrawerSetup) return;
    var openBtn = document.getElementById('blog-menu-open');
    if (!openBtn && !document.getElementById('blog-index-drawer')) return;
    window.__blogDrawerSetup = true;
    var closeBtn = document.getElementById('blog-index-close');
    var searchBtn = document.getElementById('blog-search-open');
    if (openBtn) openBtn.addEventListener('click', function(e){ e.preventDefault(); openBlogIndexDrawer(); });
    if (closeBtn) closeBtn.addEventListener('click', function(e){ e.preventDefault(); closeBlogIndexDrawer(); });
    if (searchBtn) searchBtn.addEventListener('click', function(e){
        e.preventDefault();
        var wrap = document.querySelector('.blog-search');
        var inp = document.getElementById('post-search');
        if (wrap) { wrap.classList.add('is-mobile-open'); }
        if (inp) { try { inp.focus(); inp.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch(_){} }
    });
    var drawer = document.getElementById('blog-index-drawer');
    if (drawer) drawer.addEventListener('click', function(e){ if (e.target && (e.target.hasAttribute('data-close-blog-drawer') || e.target.closest('[data-close-blog-drawer]'))) closeBlogIndexDrawer(); });
    document.addEventListener('keydown', function(e){
        var d=document.getElementById('blog-index-drawer');
        if ((e.key==='Escape'||e.code==='Escape') && d && !d.hidden) closeBlogIndexDrawer();
    }, true);
}
function renderBlogCommand(q){ var inp=document.getElementById('blog-command-input'); if(inp && typeof inp.dispatchEvent==='function'){ var ev=document.createEvent('Event'); ev.initEvent('input',true,true); if(q!=null) inp.value=q; inp.dispatchEvent(ev);} }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupBlogIndexDrawer); else setupBlogIndexDrawer();
