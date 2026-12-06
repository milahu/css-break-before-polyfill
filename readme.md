# css-break-before-polyfill

polyfill for the CSS style `break-before:left` and `break-before:right`

insert empty pages to preserve page parity:  
even pages on the left, odd pages on the right

## live demo

- [doc/example.xhtml](https://milahu.github.io/css-break-before-polyfill/doc/example.xhtml) - with polyfill
  - output: [doc/example.xhtml.pdf](https://milahu.github.io/css-break-before-polyfill/doc/example.xhtml.pdf)
- [doc/example.xhtml#no-preserve-page-parity](https://milahu.github.io/css-break-before-polyfill/doc/example.xhtml#no-preserve-page-parity) - without polyfill
  - output: [doc/example.xhtml.no-preserve-page-parity.pdf](https://milahu.github.io/css-break-before-polyfill/doc/example.xhtml.no-preserve-page-parity.pdf)

example output in the javascript console:

```
preparePrint: page overflow: input page 5 covers 2 output pages (5-6)
preparePrint: restoring page parity: inserting blank output page 7 to move input page 6 to output page 8
preparePrint: page overflow: input page 8 covers 2 output pages (10-11)
preparePrint: restoring page parity: inserting blank output page 12 to move input page 9 to output page 13
preparePrint: page overflow: input page 9 covers 4 output pages (13-16)
preparePrint: restoring page parity: inserting blank output page 17 to move input page 10 to output page 18
preparePrint: page overflow: input page 10 covers 5 output pages (18-22)
```

## bundle size

- css-break-before-polyfill.js: 7.90 KB
- css-break-before-polyfill.min.js: 3.44 KB

## browser support

these browsers fail to render the CSS style `break-before:left` and `break-before:right`

- ungoogled-chromium 152.0.7977.82
- librewolf 155.0-1

## related

- [paged-media/docs/support.md](https://github.com/humanwhocodes/paged-media/blob/main/docs/support.md#not-supported-polyfilled)
  - [paged-media.js](https://unpkg.com/@humanwhocodes/paged-media/dist/paged-media.js): 163 KB
  - [paged-media.min.js](https://unpkg.com/@humanwhocodes/paged-media/dist/paged-media.min.js): 70 KB
- [MDN: break-before](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-before)
- [pagedjs](https://github.com/pagedjs/pagedjs) - Display paginated content in the browser
  - also has a polyfill for `break-before:left` and `break-before:right`
    - [pagedjs/specs/breaks/break-before](https://github.com/pagedjs/pagedjs/tree/main/specs/breaks/break-before)
  - [paged.polyfill.js](https://unpkg.com/pagedjs/dist/paged.polyfill.js): 301 KB
  - [paged.polyfill.min.js](https://unpkg.com/pagedjs/dist/paged.polyfill.min.js): 173 KB
