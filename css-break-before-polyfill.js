// css-break-before-polyfill

// polyfill for the CSS style `break-before:left` and `break-before:right`

// insert empty pages to preserve page parity:
// even pages on the left, odd pages on the right

(() => {

"use strict";

const namespace = document.documentElement.namespaceURI;

function createDiv() {
    return document.createElementNS(namespace, "div");
}

function cleanup() {
    // console.log("cleanup");
    document.querySelectorAll(".parity-padding").forEach(element => element.remove());
}

function matchesPrintMedia(media) {
    const query = media?.mediaText?.trim();
    if (!query) return true;
    return query.split(",").some(part => {
        part = part.trim().toLowerCase();
        return (
            part === "print" ||
            part === "all" ||
            part === "not screen" ||
            (matchMedia(part).matches && !/\bscreen\b/.test(part))
        );
    });
}

function* getPageRules(container) {
    if (container.disabled) return;
    if (!matchesPrintMedia(container.media)) return;
    let rules;
    try {
        rules = container.cssRules;
    }
    catch (error) {
        if (error.name !== "SecurityError") {
            throw error;
        }
        return;
    }
    for (const rule of rules || []) {
        if (rule instanceof CSSPageRule) {
            yield rule;
        }
        else if (rule instanceof CSSImportRule) {
            if (rule.styleSheet &&
                matchesPrintMedia(rule.media)) {
                yield* getPageRules(rule.styleSheet);
            }
        }
        else if (rule instanceof CSSSupportsRule) {
            if (CSS.supports(rule.conditionText)) {
                yield* getPageRules(rule);
            }
        }
        else if (rule.cssRules) {
            yield* getPageRules(rule);
        }
    }
}

function parsePageSize(size) {
    const paperSizes = {
        "a5":     ["148mm", "210mm"],
        "a4":     ["210mm", "297mm"],
        "a3":     ["297mm", "420mm"],
        "b5":     ["176mm", "250mm"],
        "b4":     ["250mm", "353mm"],
        "jis-b5": ["182mm", "257mm"],
        "jis-b4": ["257mm", "364mm"],
        "letter": ["8.5in", "11in"],
        "legal":  ["8.5in", "14in"],
        "ledger": ["11in", "17in"],
    };
    const tokens = size.trim().toLowerCase().split(/\s+/);
    const landscape = tokens.includes("landscape");
    const dimensions = tokens.filter(token => token !== "portrait" && token !== "landscape");
    let width, height;
    if (dimensions.length === 0 || dimensions[0] === "auto") {
        // Actual printer paper size is not exposed to JS.
        throw new Error(`Unknown physical page size: ${size}`);
    }
    if (paperSizes[dimensions[0]]) {
        [width, height] = paperSizes[dimensions[0]];
        if (landscape) {
            [width, height] = [height, width];
        }
    }
    else {
        width = dimensions[0];
        height = dimensions[1] || width;
    }
    return { width, height };
}

function getPageStyle() {
    const properties = [
        "size",
        "margin-top",
        "margin-right",
        "margin-bottom",
        "margin-left",
    ];
    const values = {};
    const priorities = {};
    for (const sheet of document.styleSheets) {
        for (const rule of getPageRules(sheet)) {
            // Only generic @page rules for now.
            if (rule.selectorText.trim() !== "") {
                continue;
            }
            for (const property of properties) {
                const value = rule.style.getPropertyValue(property);
                if (!value) continue;
                const important = rule.style.getPropertyPriority(property) === "important";
                if (priorities[property] && !important) continue;
                values[property] = value;
                priorities[property] = important;
            }
        }
    }
    return values;
}

function getPageDimensions() {
    const style = getPageStyle();
    const { width, height } = parsePageSize(style.size || "auto");
    const top = style["margin-top"] || "0px";
    const right = style["margin-right"] || "0px";
    const bottom = style["margin-bottom"] || "0px";
    const left = style["margin-left"] || "0px";
    return {
        pageWidth: `calc(${width} - ${left} - ${right})`,
        pageHeight: `calc(${height} - ${top} - ${bottom})`,
    };
}

function createMeasurer() {
    const { pageWidth, pageHeight } = getPageDimensions();
    const element = createDiv();
    element.style.cssText = (
        "position: absolute;" +
        "left: -100000px;" +
        "top: 0;" +
        "visibility: hidden;" +
        "pointer-events: none;" +
        `width: ${pageWidth};` +
        `height: ${pageHeight};` +
        "margin: 0;" +
        "padding: 0;" +
        "border: 0;" +
        `column-width: ${pageWidth};` +
        "column-gap: 0;" +
        "column-fill: auto;" +
        "overflow: visible;" +
        "font-size: 10pt;" +
        ""
    );
    document.body.appendChild(element);
    return element;
}

function countPages(page, measurer) {
    const clone = page.cloneNode(true);
    clone.removeAttribute("id");
    clone.style.setProperty("break-before", "auto", "important");
    clone.style.setProperty("break-after", "auto", "important");
    clone.querySelectorAll(".eop").forEach(element => { element.style.display = "none"; });
    measurer.replaceChildren(clone);
    const width = measurer.getBoundingClientRect().width;
    const count = Math.max(1, Math.round(measurer.scrollWidth / width));
    measurer.replaceChildren();
    return count;
}

function preparePrint() {
    cleanup();
    if (!document.body.classList.contains("preserve-page-parity")) return;
    if (window.location.hash.includes("no-preserve-page-parity")) return;
    // console.log("preparePrint");
    // console.time();
    const pages = Array.from(document.querySelectorAll("div.page"));
    const measurer = createMeasurer();
    let lastOutputPage = 0;
    let outputPage = 1;
    let inputPage = 1;
    try {
        for (const page of pages) {
            const inputOdd = page.classList.contains("odd");
            const inputEven = page.classList.contains("even");
            const inputParity = (
                inputOdd ? 1 :
                inputEven ? 2 :
                0 // unknown input parity
            );
            const outputOdd = outputPage % 2 === 1;
            let extraOutputPages = outputPage - lastOutputPage - 1;
            let lastNumOutputPages = outputPage - lastOutputPage;
            // debug
            // console.log(`css-break-before-polyfill: inputPage=${inputPage} outputPage=${outputPage} lastOutputPage=${lastOutputPage} extraOutputPages=${extraOutputPages} inputOdd=${inputOdd} outputOdd=${outputOdd}`);
            if (lastNumOutputPages > 1) {
                console.log(`css-break-before-polyfill: page overflow: input page ${inputPage - 1} covers ${lastNumOutputPages} output pages (${lastOutputPage}-${outputPage - 1})`);
            }
            if (inputParity != 0 && inputOdd !== outputOdd) {
                // TODO verify page numbers
                console.log(`css-break-before-polyfill: restoring page parity: inserting blank output page ${outputPage} to move input page ${inputPage} to output page ${outputPage + 1}`);
                const blank = createDiv();
                blank.className = "parity-padding";
                blank.style.breakBefore = "page";
                blank.style.minHeight = "1px";
                page.before(blank);
                outputPage++;
            }
            lastOutputPage = outputPage;
            outputPage += countPages(page, measurer);
            inputPage += 1;
        }
    }
    finally {
        measurer.remove();
    }
    // console.timeEnd();
}

window.addEventListener("beforeprint", preparePrint);
window.addEventListener("afterprint", cleanup);

})();
