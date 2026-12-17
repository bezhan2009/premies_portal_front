// Premium behaviour for the side menu and the header search.
//
// Plain DOM code with no React internals, so the same file ships both inside the
// app (installed from MainLayout) and as a stand-alone production addon.
// It never rewrites what React renders: classes go on <html>, match highlighting
// uses the CSS Custom Highlight API (no DOM changes), and the only per-item
// state is the "mp-active" class on the header result chosen with the keyboard.

const OPENING = "mp-menu-opening";
const CLOSING = "mp-menu-closing";
const OPEN_MS = 820; // longest staggered item animation, see MenuPremium.scss
const CLOSE_MS = 190;
const HIGHLIGHT = "mp-match";
const DESKTOP = "(min-width: 769px)";

const SIDEBAR = "aside.sidebar";
const SIDEBAR_INPUT = ".sidebar-search-container input";
const SIDEBAR_ITEMS = ".nav-links a[href], .nav-links .dropdown-toggle";
const MENU_BUTTON = ".app-header .menu-btn";
const HEADER_INPUT = ".header-center .search-input";
const HEADER_RESULTS = ".header-center .search-dropdown .search-result-item";

// Lower-case, "ё" as "е": the same folding the header search uses, kept
// length-preserving so match offsets map straight back onto the text.
export function foldText(text) {
    const lower = String(text ?? "").toLocaleLowerCase("ru-RU").replace(/ё/g, "е");
    return lower.length === String(text ?? "").length ? lower : null;
}

// Non-overlapping [start, end) ranges of every needle in text, sorted.
export function findMatches(text, needles) {
    const hay = foldText(text);
    if (!hay) return [];
    const found = [];
    for (const raw of needles) {
        const needle = foldText(raw);
        if (!needle || !needle.trim()) continue;
        for (let at = hay.indexOf(needle); at !== -1; at = hay.indexOf(needle, at + needle.length)) {
            found.push([at, at + needle.length]);
        }
    }
    found.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const merged = [];
    for (const range of found) {
        const last = merged[merged.length - 1];
        if (last && range[0] < last[1]) last[1] = Math.max(last[1], range[1]);
        else merged.push([...range]);
    }
    return merged;
}

// The words the header search matches on (mirrors normalizeSearchText in Header.jsx).
export function headerTokens(query) {
    return String(query ?? "")
        .toLocaleLowerCase("ru-RU")
        .replace(/ё/g, "е")
        .replace(/[^a-zа-я0-9]+/gi, " ")
        .trim()
        .split(" ")
        .filter(Boolean);
}

export function installMenuPremium(doc = globalThis.document) {
    const win = doc?.defaultView;
    if (!win) return () => {};
    if (win.__menuPremium) return win.__menuPremium;

    const root = doc.documentElement;
    const cleanups = [];
    const timers = new Set();
    const on = (target, type, fn, options) => {
        target.addEventListener(type, fn, options);
        cleanups.push(() => target.removeEventListener(type, fn, options));
    };
    const later = (fn, ms) => {
        const id = win.setTimeout(() => {
            timers.delete(id);
            fn();
        }, ms);
        timers.add(id);
        return id;
    };
    const motionOk = () =>
        !win.matchMedia?.("(prefers-reduced-motion: reduce)").matches &&
        (win.matchMedia?.(DESKTOP).matches ?? true);

    root.classList.add("mp-enhanced");
    if (/Mac|iPhone|iPad/.test(win.navigator?.platform || "")) root.dataset.mpPlatform = "mac";

    // ---- opening / closing animation -------------------------------------
    const sidebar = () => doc.querySelector(SIDEBAR);
    const isOpen = (el) => !!el && el.classList.contains("open");
    let lastOpen = null;
    let openTimer = 0;
    let closeTimer = 0;

    const finishClosing = () => {
        win.clearTimeout(closeTimer);
        root.classList.remove(CLOSING);
    };
    const syncSidebar = () => {
        const el = sidebar();
        const open = isOpen(el);
        if (lastOpen === false && open && motionOk()) {
            finishClosing();
            win.clearTimeout(openTimer);
            root.classList.add(OPENING);
            openTimer = later(() => root.classList.remove(OPENING), OPEN_MS);
        }
        if (!open) {
            root.classList.remove(OPENING);
            finishClosing();
        }
        root.classList.toggle("mp-menu-open", open);
        lastOpen = el ? open : null;
    };

    let passThrough = false;
    on(
        doc,
        "click",
        (event) => {
            const button = event.target?.closest?.(MENU_BUTTON);
            if (!button || passThrough || !isOpen(sidebar()) || !motionOk()) return;
            // Play the closing animation first, then let React close the menu.
            event.preventDefault();
            event.stopPropagation();
            if (root.classList.contains(CLOSING)) return;
            root.classList.remove(OPENING);
            root.classList.add(CLOSING);
            later(() => {
                passThrough = true;
                try {
                    button.click();
                } finally {
                    passThrough = false;
                }
                // Normally removed once the sidebar reports closed; this is the safety net.
                closeTimer = later(finishClosing, 400);
            }, CLOSE_MS);
        },
        true,
    );

    // ---- match highlighting (CSS Custom Highlight API) ---------------------
    const canHighlight = typeof win.Highlight === "function" && !!win.CSS?.highlights;
    let highlightFrame = 0;
    const addRanges = (ranges, container, needles) => {
        if (!container || !needles.length) return;
        const walker = doc.createTreeWalker(container, win.NodeFilter.SHOW_TEXT);
        for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            for (const [start, end] of findMatches(node.nodeValue, needles)) {
                const range = new win.Range();
                range.setStart(node, start);
                range.setEnd(node, end);
                ranges.push(range);
            }
        }
    };
    const refreshHighlights = () => {
        highlightFrame = 0;
        if (!canHighlight) return;
        const ranges = [];
        const menuQuery = doc.querySelector(SIDEBAR_INPUT)?.value ?? "";
        // DynamicMenu filters with name.toLowerCase().includes(query): same needle here.
        if (menuQuery.trim()) addRanges(ranges, doc.querySelector(`${SIDEBAR} .nav-links`), [menuQuery]);
        const tokens = headerTokens(doc.querySelector(HEADER_INPUT)?.value);
        doc.querySelectorAll(`${HEADER_RESULTS} .result-name`).forEach((el) => addRanges(ranges, el, tokens));
        if (ranges.length) win.CSS.highlights.set(HIGHLIGHT, new win.Highlight(...ranges));
        else win.CSS.highlights.delete(HIGHLIGHT);
    };
    const scheduleHighlights = () => {
        if (!highlightFrame) highlightFrame = win.requestAnimationFrame(refreshHighlights);
    };

    // ---- keyboard: header search results -----------------------------------
    let headerIndex = -1;
    const headerItems = () => [...doc.querySelectorAll(HEADER_RESULTS)];
    const paintHeaderActive = () => {
        const items = headerItems();
        if (headerIndex >= items.length) headerIndex = items.length - 1;
        items.forEach((item, i) => item.classList.toggle("mp-active", i === headerIndex));
        if (headerIndex >= 0) items[headerIndex].scrollIntoView?.({ block: "nearest" });
    };

    // ---- keyboard: side menu ------------------------------------------------
    const menuItems = () =>
        [...doc.querySelectorAll(`${SIDEBAR} :is(${SIDEBAR_ITEMS})`)].filter((el) => el.offsetParent !== null);
    const setReactInputValue = (input, value) => {
        const setter = Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, "value")?.set;
        setter?.call(input, value);
        input.dispatchEvent(new win.Event("input", { bubbles: true }));
    };
    const focusMenuSearch = () => {
        const tryFocus = (attempt) => {
            const input = doc.querySelector(SIDEBAR_INPUT);
            if (input && input.offsetParent !== null) {
                input.focus();
                input.select();
            } else if (attempt < 30) {
                win.requestAnimationFrame(() => tryFocus(attempt + 1));
            }
        };
        if (!isOpen(sidebar())) doc.querySelector(MENU_BUTTON)?.click();
        tryFocus(0);
    };
    const typing = (el) =>
        !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));

    on(
        doc,
        "keydown",
        (event) => {
            const target = event.target;

            // Ctrl/Cmd+K anywhere: open the menu and jump into its search.
            if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
                event.preventDefault();
                focusMenuSearch();
                return;
            }
            // "/" outside a text field: focus the portal-wide search.
            if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !typing(target)) {
                const input = doc.querySelector(HEADER_INPUT);
                if (input) {
                    event.preventDefault();
                    input.focus();
                }
                return;
            }

            if (target?.matches?.(HEADER_INPUT)) {
                const items = headerItems();
                if ((event.key === "ArrowDown" || event.key === "ArrowUp") && items.length) {
                    event.preventDefault();
                    // Cycle input (-1) -> first … last -> input.
                    const slots = items.length + 1;
                    const step = event.key === "ArrowDown" ? 1 : -1;
                    headerIndex = (((headerIndex + 1 + step) % slots) + slots) % slots - 1;
                    paintHeaderActive();
                } else if (event.key === "Enter" && headerIndex >= 0 && items[headerIndex]) {
                    event.preventDefault();
                    event.stopPropagation(); // the header would otherwise open the first result
                    items[headerIndex].click();
                    headerIndex = -1;
                }
                return;
            }

            if (target?.matches?.(SIDEBAR_INPUT)) {
                const items = menuItems();
                if (event.key === "ArrowDown" && items.length) {
                    event.preventDefault();
                    items[0].focus();
                } else if (event.key === "Enter") {
                    const first = items.find((el) => el.matches("a[href]"));
                    if (target.value.trim() && first) {
                        event.preventDefault();
                        first.click();
                    }
                } else if (event.key === "Escape") {
                    event.preventDefault();
                    if (target.value) setReactInputValue(target, "");
                    else target.blur();
                }
                return;
            }

            if (target?.closest?.(`${SIDEBAR} .nav-links`)) {
                const items = menuItems();
                const index = items.indexOf(target);
                if (index === -1) return;
                const move = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: items.length - 1 }[event.key];
                if (move !== undefined) {
                    event.preventDefault();
                    if (move < 0) doc.querySelector(SIDEBAR_INPUT)?.focus();
                    else items[Math.min(move, items.length - 1)].focus();
                } else if (event.key === "Escape") {
                    event.preventDefault();
                    doc.querySelector(SIDEBAR_INPUT)?.focus();
                }
            }
        },
        true,
    );

    on(
        doc,
        "input",
        (event) => {
            if (event.target?.matches?.(HEADER_INPUT)) {
                headerIndex = -1;
                paintHeaderActive();
            }
            scheduleHighlights();
        },
        true,
    );

    // ---- watch React's renders ----------------------------------------------
    const observer = new win.MutationObserver((records) => {
        let highlights = false;
        let header = false;
        for (const record of records) {
            const target = record.target;
            if (record.type === "attributes" && !target.matches?.(SIDEBAR)) continue;
            if (record.type === "childList" && target.closest?.(".sidebar, .header-center")) {
                highlights = true;
                if (target.closest(".header-center")) header = true;
            }
        }
        syncSidebar();
        if (header) paintHeaderActive();
        if (highlights) scheduleHighlights();
    });
    observer.observe(doc.body || root, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    syncSidebar();
    scheduleHighlights();

    const cleanup = () => {
        observer.disconnect();
        cleanups.splice(0).forEach((fn) => fn());
        timers.forEach((id) => win.clearTimeout(id));
        if (highlightFrame) win.cancelAnimationFrame(highlightFrame);
        if (canHighlight) win.CSS.highlights.delete(HIGHLIGHT);
        root.classList.remove("mp-enhanced", OPENING, CLOSING, "mp-menu-open");
        delete win.__menuPremium;
    };
    win.__menuPremium = cleanup;
    return cleanup;
}
