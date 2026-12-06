# css-break-before-polyfill

polyfill for the CSS style `break-before:left` and `break-before:right`

insert empty pages to preserve page parity:  
even pages on the left, odd pages on the right

## live demo

- [doc/example.xhtml](https://milahu.github.io/css-break-before-polyfill/doc/example.xhtml) - with polyfill
  - output: [doc/example.xhtml.pdf](https://milahu.github.io/css-break-before-polyfill/doc/example.xhtml.pdf)
- [doc/example.xhtml#no-preserve-page-parity](https://milahu.github.io/css-break-before-polyfill/doc/example.xhtml#no-preserve-page-parity) - without polyfill
  - output: [doc/example.xhtml.no-preserve-page-parity.pdf](https://milahu.github.io/css-break-before-polyfill/doc/example.xhtml.no-preserve-page-parity.pdf)

## bundle size

- css-break-before-polyfill.js: 7.76 KB
- css-break-before-polyfill.min.js: 3.35 KB

## browser support

these browsers fail to render the CSS style `break-before:left` and `break-before:right`

- ungoogled-chromium 152.0.7977.82
- librewolf 155.0-1

## related

- [paged-media/docs/support.md](https://github.com/humanwhocodes/paged-media/blob/main/docs/support.md#not-supported-polyfilled)
- [MDN: break-before](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-before)
- [pagedjs](https://github.com/pagedjs/pagedjs) - Display paginated content in the browser
  - also has a polyfill for `break-before:left` and `break-before:right`
    - [pagedjs/specs/breaks/break-before](https://github.com/pagedjs/pagedjs/tree/main/specs/breaks/break-before)
  - [paged.polyfill.js](https://unpkg.com/pagedjs/dist/paged.polyfill.js): 301 KB
  - [paged.polyfill.min.js](https://unpkg.com/pagedjs/dist/paged.polyfill.min.js): 173 KB
