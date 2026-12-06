// css-break-before-polyfill

// polyfill for the CSS style `break-before:left` and `break-before:right`

// insert empty pages to preserve page parity:
// even pages on the left, odd pages on the right

(() => {

"use strict";

// FIXME parse pageWidth and pageHeight from page style
// @media print {
//     @page {
//         size: A5 portrait;
//         margin: 10mm;
//     }
// }
const pageWidth = "128mm";
const pageHeight = "190mm";

const namespace = document.documentElement.namespaceURI;

function createDiv() {
    return document.createElementNS(namespace, "div");
}

function cleanup() {
    // console.log("cleanup");
    document.querySelectorAll(".parity-padding").forEach(element => element.remove());
}

function createMeasurer() {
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
            // console.log(`preparePrint: inputPage=${inputPage} outputPage=${outputPage} lastOutputPage=${lastOutputPage} extraOutputPages=${extraOutputPages} inputOdd=${inputOdd} outputOdd=${outputOdd}`);
            if (lastNumOutputPages > 1) {
                console.log(`preparePrint: page overflow: input page ${inputPage - 1} covers ${lastNumOutputPages} output pages (${lastOutputPage}-${outputPage - 1})`);
            }
            if (inputParity != 0 && inputOdd !== outputOdd) {
                // TODO verify page numbers
                console.log(`preparePrint: restoring page parity: inserting blank output page ${outputPage} to move input page ${inputPage} to output page ${outputPage + 1}`);
                const blank = createDiv();
                blank.className = "parity-padding";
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
