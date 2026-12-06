# CSS Page Margins

**User:** Anonymous  
**Created:** 2026/12/5 11:58:30  
**Updated:** 2026/12/6 9:11:20  
**Exported:** 2026/12/6 9:12:33  
**Link:** [<https://chatgpt.com/c/6b13ee55-c9a4-83ed-8860-38957568a619>](https://chatgpt.com/c/6b13ee55-c9a4-83ed-8860-38957568a619)

## Prompt:

12/5/2026, 11:59:34 AM

in the print layout of an HTML document, how can i apply different page margins to left versus right pages? (odd pages are right pages, even pages are left pages)

## Response:

12/5/2026, 11:59:34 AM

You can use the CSS **`@page :left` and `@page :right` pseudo-classes** to define different margins for even and odd pages in a printed HTML document.

This creates mirrored margins, which are particularly useful for double-sided printing and bookbinding.

<box border radius="xl" padding={3} gap={2}>
  <svg viewBox="0 0 340 234" width="100%">
    {#each [14,176] as x,i}
      <rect x={x} y="12" width="150" height="210" rx="1" fill="#ffffff" stroke="#9ca3af"/>
      <rect x={x+(i===0?11:18)} y="26" width="121" height="182" fill="#e0e7ef" stroke="#94a3b8" strokeDasharray="3 3"/>
      <rect x={i===0?146:176} y="12" width="18" height="210" fill="#94a3b8" opacity=".18"/>
      {#each Array.from({length:15}) as _,j}
        <rect x={x+(i===0?19:26)} y={47+j*9} width={j%5===4?66:105} height="2.5" rx="1" fill="#94a3b8" opacity=".65"/>
      {/each}
      <text x={x+75} y="38" textAnchor="middle" fontSize="8" fill="#475569">{i===0?"EVEN PAGE":"ODD PAGE"}</text>
      <text x={x+75} y="217" textAnchor="middle" fontSize="8" fill="#475569">{i===0?"2":"3"}</text>
    {/each}
    <path d="M170 8 V226" stroke="currentColor" strokeDasharray="3 4" opacity=".4"/>
    {#each [{x:19.5,t:"15 mm"},{x:155,t:"25 mm"},{x:185,t:"25 mm"},{x:320.5,t:"15 mm"}] as m}
      <text transform={`translate(${m.x},117) rotate(-90)`} textAnchor="middle" fontSize="8" fill="#475569">{m.t}</text>
    {/each}
  </svg>
  <grid columns={2} gap={2}>
    <grid-item>
      <text textAlign="center" weight="medium">`:left`</text>
      <caption textAlign="center">Even pages (2, 4, 6, …)</caption>
    </grid-item>
    <grid-item>
      <text textAlign="center" weight="medium">`:right`</text>
      <caption textAlign="center">Odd pages (1, 3, 5, …)</caption>
    </grid-item>
  </grid>
  <caption textAlign="center">Inner margin: 25 mm · Outer margin: 15 mm</caption>
</box>

### Special margins for the first page

You can also override the margins specifically for the first page using `:first`:

### Forcing content onto a particular side

For example, if you want every chapter to start on an odd (right-hand) page:

This may insert a blank page where necessary, depending on the rendering engine.

### Browser compatibility

The `@page :left` and `@page :right` selectors are supported by modern browsers. However, more advanced pagination features, such as forcing left- or right-hand page breaks, may behave differently between browsers.

For precise, book-quality print layouts, dedicated paged-media engines such as Paged.js, Vivliostyle, PrinceXML or WeasyPrint are worth considering.

Documentation: [MDN - @page](https://developer.mozilla.org/en-US/docs/Web/CSS/@page).

## Prompt:

12/5/2026, 12:35:26 PM

ok, but i have this special situation:

i am scanning books to EPUB-FXL documents, and currently i am trying to implement a minimal print style for the "fulltext" version of the scanned book, which simply is all the OCR-recognized text joined into lines, paragraphs and pages. the problem here is that my OCR engine can fail on complex layouts (two-column layouts, tables, graphics with text, ...) where it produces pages with too much vertical height, so what originally was only one page can become two or even more pages... but in this situation, i want to preserve the parity of pages, so that the book's original odd pages always start on a right page (and the book's original even pages always start on a left page).

so i want to implement different styles for different page parities (odd or even) with the CSS classes "odd" and "even" like

    <div class="page odd" id="page-001">
    <!-- ... -->
    </div>
    <div class="page even" id="page-002">
    <!-- ... -->
    </div>
    <div class="page odd" id="page-003">
    <!-- ... -->
    </div>
    <div class="page even" id="page-004">
    <!-- ... -->
    </div>

how can i implement this with CSS?

## Response:

12/5/2026, 12:35:27 PM

This is exactly what the CSS properties **`break-before: right` and `break-before: left`** are intended for. You can enforce the original page parity independently of how many physical print pages each OCR page occupies.

## CSS implementation

The `page-break-before` declarations are legacy equivalents, included for compatibility.

Importantly, you should **not** apply `break-inside: avoid` to your `.page` containers, since you explicitly want to allow oversized OCR pages to flow across multiple physical pages.

## Expected pagination behavior

Suppose original page 3 contains too much OCR text and occupies two physical pages. The rendering engine should automatically insert a blank page before original page 4 to restore the correct parity.

<card gap={3}>
  <caption>Normal pagination</caption>
  <svg viewBox="0 0 340 119" width="100%">
    {#each [0,1,2,3] as i}
      <rect x={9+i*84} y="17" width="70" height="85" rx="2" fill={i%2===0?"#dbeafe":"#dcfce7"} stroke={i%2===0?"#93b4dc":"#86b99b"}/>
      <text x={44+i*84} y="10" fontSize="9" textAnchor="middle" fill="currentColor">{i%2===0?"Right":"Left"}</text>
      <text x={44+i*84} y="51" fontSize="10" textAnchor="middle" fill="#334155">Original</text>
      <text x={44+i*84} y="70" fontSize="17" fontWeight="bold" textAnchor="middle" fill="#334155">{i+1}</text>
      <text x={44+i*84} y="115" fontSize="9" textAnchor="middle" fill="currentColor">Print {i+1}</text>
    {/each}
  </svg>
  <divider/>
  <caption>Pagination with overflowing original page 3</caption>
  <svg viewBox="0 0 340 110" width="100%">
    {#each [1,2,3,3,0,4] as n,i}
      <rect x={4+i*56} y="17" width="51" height="75" rx="2" fill={n===0?"none":n%2===0?"#dcfce7":"#dbeafe"} stroke={n===0?"#9ca3af":n%2===0?"#86b99b":"#93b4dc"} strokeDasharray={n===0?"3 3":"none"}/>
      <text x={29.5+i*56} y="10" fontSize="9" textAnchor="middle" fill="currentColor">{i%2===0?"Right":"Left"}</text>
      {#if n!==0}
        <text x={29.5+i*56} y="43" fontSize="9" textAnchor="middle" fill="#334155">{i===3?"Continued":"Original"}</text>
        <text x={29.5+i*56} y="62" fontSize="16" fontWeight="bold" textAnchor="middle" fill="#334155">{n}</text>
      {:else}
        <text x={29.5+i*56} y="51" fontSize="10" textAnchor="middle" fill="currentColor">Blank</text>
      {/if}
      <text x={29.5+i*56} y="105" fontSize="9" textAnchor="middle" fill="currentColor">Print {i+1}</text>
    {/each}
  </svg>
  <row wrap="wrap" justify="center" gap={3}>
    <row align="center" gap={1}><box size="10px" background="#dbeafe" radius="2px"/><caption>Original odd</caption></row>
    <row align="center" gap={1}><box size="10px" background="#dcfce7" radius="2px"/><caption>Original even</caption></row>
  </row>
</card>

This also works conceptually when an original page occupies three, four or more physical pages. No manual page counting is necessary.

## Styling automatically inserted blank pages

The CSS Paged Media specification also provides the `:blank` pseudo-class:

This can be useful for suppressing running headers and footers on automatically inserted blank pages.

## Important limitation: browser support

Unfortunately, there is a difference between what the CSS specification defines and what ordinary browsers actually implement.

Browsers may treat `break-before: left` and `break-before: right` identically to `break-before: page`, without inserting the necessary blank pages to enforce parity.

| Rendering engine         | Enforced page parity   |
|--------------------------|------------------------|
| Chrome / Chromium / Edge | Not reliably supported |
| Firefox                  | Not reliably supported |
| Safari                   | Not reliably supported |
| Paged.js                 | Supported              |
| Vivliostyle              | Supported              |
| PrinceXML                | Supported              |
| WeasyPrint               | Supported              |

For your particular EPUB-FXL digitization workflow, I would consider **Paged.js** if you want to retain an HTML-based, browser-accessible solution.

Your existing HTML structure is already perfectly suited to this approach. You do not need to modify the OCR-generated markup or calculate the height of individual pages.

The important distinction is that:

- `.page.odd` and `.page.even` describe the **original scanned page parity**.
- `break-before: left/right` enforces the **physical starting page parity**.
- `@page :left/right` controls the **physical page margins**, including overflow pages.

With a compliant paged-media rendering engine, all three work together automatically, without any custom JavaScript pagination logic.

## Prompt:

12/5/2026, 8:02:21 PM

this sounds good in theory, but does not work in practice. example XHTML document:


    <?xml version="1.0" encoding="UTF-8"?>
    <!DOCTYPE html>
    <html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
    <head>
    <title>Die Insider, Band 2</title>
    <meta name="generator" content="hocr-to-epub-fxl" />
    <link rel="canonical" href="https://milahu.github.io/gary-allen-die-insider-band-2-1998/OEBPS/allpages.xhtml"/>

    <style>
     @media print {
      body {
       font-size: 10pt;
      }
      @page {
       size: A5 portrait;
       margin: 1cm;
      }
      @page :left {
       margin: 1cm;
      }
      @page :right {
       margin: 1cm;
      }
      body.break-after-page div.page {
       break-after: page;
      }
      body.preserve-page-parity div.page.odd {
       page-break-before: right;
       break-before: right;
      }
      body.preserve-page-parity div.page.even {
       page-break-before: left;
       break-before: left;
      }
      div.page {
       /* preserve page breaks at empty pages */
       min-height: 1px;
      }
      /* avoid page overflows from "end of page" linebreaks */
      span.eop {
       display: none;
      }
     }
    </style>
    </head>
    <body class="preserve-page-parity">
    <!-- 001.xhtml-->
    <div class="page odd" id="page-001">

    <span class="eop"><br/><br/><br/><br/></span>
    </div>
    <!-- 002.xhtml-->
    <div class="page even" id="page-002">

    <span class="eop"><br/><br/><br/><br/></span>
    </div>
    <!-- 003.xhtml-->
    <div class="page odd" id="page-003">

    <div class="p">
    DIE ALLEN<br/>
    INSIDER<br/><br/>
    </div>
    <div class="p">
    BAUMEISTER DER „NEUEN WELT-ORDNUNG*<br/><br/>
    </div>
    <div class="p">
    Band 2<span class="eop"><br/><br/><br/><br/></span>
    </div>
    </div>
    <!-- 004.xhtml-->
    <div class="page even" id="page-004">

    <div class="p">
    Copyright © 1976 by Gary Allen<br/><br/>
    </div>
    <div class="p">
    Titel der amerikanischen Originalausgabe:<br/><br/>
    </div>
    <div class="p">
    The Rockefeller File<br/><br/>
    </div>
    <div class="p">
    Copyright der deutschen Lizenzausgaben bei VAP-Wiesbaden 1976—1992,<br/>
    alle Rechte vorbehalten.<br/><br/>
    </div>
    <div class="p">
    Kein Teil dieses Buches darf ohne ausdrückliche schriftliche Genehmigung<br/>
    des Verlages in irgendeiner Form übermittelt oder reproduziert, weder foto-<br/>
    mechanisch (Foto- oder Mikrokopie) noch akustisch (Rundfunk, Fernsehen,<br/>
    Kassette, Vorträge etc.) noch elektronisch gespeichert werden. Jede im Be-<br/>
    reich eines gewerblichen Unternehmens hergestellte oder benützte Kopie<br/>
    dient gewerblichen Zwecken und verpflichtet gemäß $ 54 (2) UrhG zur Zah-<br/>
    lung einer Vergütung.<br/><br/>
    </div>
    <div class="p">
    Titel und Design urheberrechtlich geschützt.<br/><br/>
    </div>
    <div class="p">
    2. unveränderte Auflage 1992<br/><br/>
    </div>
    <div class="p">
    ISBN 3-922367-03-8 Verkehrs-Nummer 16645<br/><br/>
    </div>
    <div class="p">
    Gesamtherstellung: Kölle-Druck GmbH, 4994 Preußisch Oldendorf<br/>
    Verlagsauslieferung: VAP, Postfach 1180, 4994 Preußisch Oldendorf<br/><br/>
    </div>
    <div class="p">
    Telefon (05742) 2073 + 74, Telefax (05742) 5570<br/><br/>
    </div>
    <div class="p">
    Gedruckt in Deutschland<span class="eop"><br/><br/><br/><br/></span>
    </div>
    </div>
    <!-- 005.xhtml-->
    <div class="page odd" id="page-005">

    <div class="p">
    INHALTSVERZEICHNIS<br/><br/>
    </div>
    <div class="p">
    Vorwort ; .<br/>
    Der Mythos von den Dollar- Milliarden ;<br/>
    Der heilige Sünder<br/><br/>
    </div>
    <div class="p">
    Die Raubfamilie ;<br/><br/>
    </div>
    <div class="p">
    Gewinn x Philanthropie = Macht .<br/><br/>
    </div>
    <div class="p">
    Das Establishment<br/><br/>
    </div>
    <div class="p">
    Im Medienreich ;<br/><br/>
    </div>
    <div class="p">
    Selbstaufgabe durch Übereinkunft<br/>
    Freiwillige Kapitulation .<br/><br/>
    </div>
    <div class="p">
    Die große rote Maschine<br/><br/>
    </div>
    <div class="p">
    Die Planer .<br/><br/>
    </div>
    <div class="p">
    Der große Energieschwindel<br/><br/>
    </div>
    <div class="p">
    Die Macht hinter dem Thron<br/><br/>
    </div>
    <div class="p">
    Nixon und Watergate<br/><br/>
    </div>
    <div class="p">
    Nachwort<br/><br/>
    </div>
    <div class="p">
    Personen- und Sachregister<br/><br/>
    </div>
    <div class="p">
    Anhang<br/><br/>
    </div>
    <div class="p">
    Neue Welt-Ordnung .<br/><br/>
    </div>
    <div class="p">
    Die Weltregierung<br/>
    US-Superkapitalismus .<br/>
    Das Politbüro für die Superreichen? .<br/>
    Die Kontrolle der politischen Parteien<br/><br/>
    </div>
    <div class="p">
    Die Schwester-Organisationen des Council on Foreign Relations ;<br/><br/>
    </div>
    <div class="p">
    Deutsche Gesellschaft für Auswärtige Politik .<br/>
    Rockefellers Trilaterale Kommission<br/>
    Mitglieder des Bilderberger Treffens<br/><br/>
    </div>
    <div class="p">
    11<br/>
    27<br/>
    35<br/>
    51<br/>
    68<br/>
    85<br/>
    100<br/>
    114<br/>
    127<br/>
    161<br/>
    176<br/>
    198<br/>
    217<br/>
    243<br/>
    241<br/><br/>
    </div>
    <div class="p">
    243<br/>
    244<br/>
    244<br/>
    245<br/>
    246<br/>
    247<br/>
    248<br/>
    250<br/>
    251<span class="eop"><br/><br/><br/><br/></span>
    </div>
    </div>
    <!-- 006.xhtml-->
    <div class="page even" id="page-006">
    (empty page 6)
    <span class="eop"><br/><br/><br/><br/></span>
    </div>
    <!-- 007.xhtml-->
    <div class="page odd" id="page-007">

    <div class="p">
    Liebe Leser!<br/><br/>
    </div>
    <div class="p">
    Die Superreichen in Amerika erfreuen sich einer Macht<br/>
    und solcher Vorrechte, wie sie den meisten von uns unvor-<br/>
    stellbar erscheinen müssen. Wer kann sich ausmalen, wie es<br/>
    ist, wenn er über ein privates Reich gebietet, zu dem 100<br/>
    Wohnhäuser, 2500 Bedienstete, tausende und abertausende<br/>
    von Annehmlichkeiten und ungezählte Dollarmillionen ge-<br/>
    hören?<br/><br/>
    </div>
    <div class="p">
    Amerika hat eine Familie von Finanzzaren, die solchen<br/>
    Reichtum seit Generationen kennt. Das sind natürlich die<br/>
    Rockefellers. Wenn die Rockefellers aber mit ihrem Reichtum<br/>
    zufrieden gewesen wären, wenn sie mit ihrem Vermögen nur<br/>
    ihre Wünsche befriedigt hätten, dann wäre dieses Buch nicht<br/>
    geschrieben worden. Und ich würde nicht in Sie dringen, es<br/>
    zu lesen.<br/><br/>
    </div>
    <div class="p">
    Geld reicht nicht aus, um den Durst und die Gier der<br/>
    Superreichen zu stillen. Viele von ihnen setzen deshalb ihren<br/>
    großen Reichtum ein und den Einfluß, den er ihnen sichert,<br/>
    um noch mehr Macht zu erwerben. Macht in einer Größen-<br/>
    ordnung, von der die Tyrannen und Despoten früherer Zeit-<br/>
    alter nicht einmal träumen konnten. Macht im Weltmaßstab.<br/>
    Macht über Völker, nicht nur über Waren.<br/><br/>
    </div>
    <div class="p">
    DIE ROCKEFELLER PAPIERE sind keine erdachte<br/>
    Geschichte. Es ist ein zusammenfassender, packender und er-<br/>
    schreckender Bericht über den vielleicht wichtigsten Vorgang,<br/>
    der in unsere Lebenszeit fällt — das Streben der Rockefel-<br/>
    lers und ihrer Verbündeten, um eine Weltregierung einzuset-<br/>
    zen, die Superkapitalismus und Kommunismus unter einem<br/>
    gemeinsamen Zeltdach vereint und ihrer Kontrolle unter-<br/>
    steht.<span class="eop"><br/><br/><br/><br/></span>
    </div>
    </div>
    </body>
    </html>

pages 1 2 render correctly as empty pages

pages 3 4 5 render correctly

page 5 (with the table of contents) has too much height, so it overflows to page 6

now the rendering engine should add an empty page 7, so the original page 6 becomes the new page 8 (both are even pages, so the page parity is preserved). but here the rendering engine seems to fail to insert this empty page, because the original page 6 becomes the new page 7 (but it should become the new page 8)

so... do you have ideas how to fix this?

## Response:

12/5/2026, 8:02:26 PM

> **Searched 6 websites**
>
> Worked for 5s

Your XHTML and CSS are correct. The behavior you describe is a limitation of the rendering engine, rather than a problem with your selectors or document structure.

The CSS Fragmentation specification explicitly allows a rendering engine to interpret `left` and `right` as ordinary page breaks. Consequently, even though a browser recognizes `break-before: left`, it does not necessarily implement the logic required to insert an additional blank page.

Your expected result is:

| Physical page | Original page                     | Side  |
|--------------:|-----------------------------------|-------|
|             1 | 1 (empty)                         | Right |
|             2 | 2 (empty)                         | Left  |
|             3 | 3                                 | Right |
|             4 | 4                                 | Left  |
|             5 | 5 (table of contents)             | Right |
|             6 | 5 (continuation)                  | Left  |
|             7 | Automatically inserted blank page | Right |
|             8 | 6 (empty)                         | Left  |
|             9 | 7                                 | Right |

There are several ways to solve this, depending on whether you want to support native browser printing or are willing to use a dedicated pagination engine.

## 1. Why changing the CSS won't fix native pagination

The distinction between the older and newer specifications is interesting here:

- [CSS 2.2, section 13.3.1](https://www.w3.org/TR/CSS22/page.html#page-breaks) explicitly permits browsers to treat `left` and `right` as `always`. <Cite ref="turn739663search24"/>
- [CSS Fragmentation Module Level 3](https://www.w3.org/TR/css-break-3/#break-between) defines the correct behavior of inserting one or two page breaks. <Cite ref="turn739663search2"/>

Unfortunately, none of these alternatives is a reliable workaround in an engine that doesn't implement parity enforcement:

The underlying problem is that CSS has no mechanism to conditionally insert an element based on the physical page number on which another element would appear.

Even `@supports (break-before: left)` won't help, because it tests whether the property value is recognized, not whether its pagination behavior is implemented correctly.

## 2. Pure CSS workaround: make every original page occupy an odd number of physical pages

There is a mathematical property of your layout that is useful:

Every original page must occupy an **odd number of physical pages**, including any additional blank pages.

<box border radius="lg" padding={3} gap={3}>
  {#each [1,2,3,4] as n}
    <box gap={1}>
      <text weight="medium" size="sm">{n} content {n===1?"page":"pages"} → {n%2===0?n+1:n} physical {n===1?"page":"pages"}</text>
      <row align="center" gap={1}>
        {#each Array.from({length:n+(n%2===0?1:0)}) as _,i}
          <box width="44px" gap={1}>
            <svg viewBox="0 0 44 58" width="44px">
              <rect x="1" y="1" width="42" height="56" rx="2" fill={i===n?"none":"#94a3b8"} fillOpacity=".15" stroke="#94a3b8" strokeDasharray={i===n?"3 2":"none"}/>
              {#if i<n}
                {#each Array.from({length:7}) as _,j}
                  <rect x="7" y={9+j*6} width={j===6?19:30} height="2" fill="#94a3b8"/>
                {/each}
              {:else}
                <text x="22" y="31" fontSize="9" textAnchor="middle" fill="currentColor">Blank</text>
              {/if}
            </svg>
          </box>
        {/each}
        <icon name="arrow-right" color="secondary"/>
        <box border radius="sm" width="44px" height="58px" align="center" justify="center">
          <text size="xs">Next</text>
        </box>
      </row>
    </box>
  {/each}
</box>

Unfortunately, CSS alone cannot dynamically calculate this number. However, if you are willing to use a little JavaScript, you can approximate it.

## 3. Minimal JavaScript workaround for native browser printing

Since your fulltext document has a relatively simple layout, you could measure the height of every original page before printing and insert a blank page wherever necessary.

For A5 paper with 1 cm margins:

- Paper width: 148 mm
- Paper height: 210 mm
- Available content width: 128 mm
- Available content height: 190 mm

First, add a measurement mode to your CSS:

Then add the following JavaScript. Since you are using XHTML, I've included the CDATA wrapper and namespace-aware element creation.

This also handles nonconsecutive original page numbers, provided that their `odd` and `even` classes are correct.

**However, this solution is only an approximation.** Measuring an unfragmented element is not necessarily equivalent to measuring its printed fragments.

Factors that can invalidate the calculation include:

- `orphans` and `widows` rules.
- Paragraphs that cannot be split.
- Fractional line heights and rounding errors.
- Margin collapsing.
- User-defined print settings.
- Font substitution.
- Unbreakable elements.

You could reduce some of these discrepancies using:

But there is still no guarantee of correct pagination. The browser does not expose its actual native print pagination through a standard JavaScript API.

## 4. Paged.js - actual pagination in the browser

If adding JavaScript is acceptable, a more robust solution is [Paged.js](https://pagedjs.org/).

Unlike the previous workaround, Paged.js performs its own pagination and explicitly supports inserting blank pages for `break-before: left` and `break-before: right`. <Cite ref="turn739663search0"/>

In principle, you can load it with:

And retain your original CSS:

The disadvantage is that Paged.js transforms the document into a paginated DOM, which is probably more invasive than you want for your minimal fulltext viewer.

You could make it an optional print mode instead of enabling it by default. For your XHTML documents, I would also test its compatibility with documents served as `application/xhtml+xml` rather than `text/html`.

## 5. WeasyPrint - probably the simplest solution for offline PDF generation

If your `hocr-to-epub-fxl` generator is also intended to produce printable PDFs, you could use WeasyPrint:

Or directly from Python:

WeasyPrint implements page-side breaks and can use your existing CSS without requiring you to implement your own pagination algorithm.

## 6. Another CSS-only alternative: named pages

If preserving the original page margins is more important than preserving physical page parity, you could use named pages:

Unlike `@page :left` and `@page :right`, these named page styles are associated with your HTML elements rather than physical page parity.

This would preserve the original margin orientation even after an overflow, but it would **not** solve the physical double-sided printing problem.

## Comparison

| Solution | Preserves physical parity | Pure CSS | Native browser printing |
|----|----|----|----|
| `break-before: left/right` | Engine-dependent | Yes | Yes |
| Named pages | No | Yes | Yes |
| JavaScript height measurement | Approximately | No | Yes |
| Paged.js | Yes | No | Via generated layout |
| WeasyPrint | Yes | Yes | No |

For your `hocr-to-epub-fxl` project, I would retain the existing CSS as the standards-based implementation and offer Paged.js or WeasyPrint as an optional solution for exact parity preservation.

I haven't executed your particular XHTML example against these rendering engines, so the JavaScript workaround and XHTML compatibility would still need testing.

**Which browser are you testing with - Firefox or Chromium?** That would help narrow down whether there is an engine-specific workaround that avoids introducing an entire pagination library.

## Prompt:

12/5/2026, 8:19:29 PM

# Selected text:

## Selection 1

Consequently, even though a browser recognizes break-before: left, it does not necessarily implement the logic required to insert an additional blank page.

## My request:

that makes no sense.

according to MDN ([<https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-before>](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-before)) the style `break-before: left;` means

> Forces one or two page breaks right before the principal box, whichever will make the next page into a left page. It's the page placed on the left side of the spine of the book or the back side of the page in duplex printing.

and the "Browser compatibility" says that "break-before" and "left" are supported by my browser (chrome) since version 50 (i am using ungoogled-chromium version 152.0.7977.82)

so... wtf?! why does this not "just work" out of the box? why do i have to add a 300KB javascript polyfill (paged.polyfill.js) to make this work as required by the CSS spec?!

i really want to make this work with just plain CSS, can i...?

## Response:

12/5/2026, 8:19:34 PM

> **Searched 8 websites**
>
> Worked for 10s

You're right to question this. If MDN explicitly lists `break-before: left` as supported by Chromium, it is entirely reasonable to expect Chromium to implement the documented behavior, including the insertion of blank pages.

There is an important distinction between three levels of CSS support:

- **Parser support:** Chromium accepts `break-before: left` as valid CSS.
- **Page-break support:** Chromium actually starts a new page before the element.
- **Page-parity support:** Chromium inserts an additional blank page when necessary to ensure that the next page is a left-hand page.

Your example demonstrates that the first two work, but the third apparently does not.

The question is whether this is a known Chromium implementation limitation, a regression, or something specific to your document.

## 1. This is a known implementation limitation

I found independent documentation from the [paged-media project](https://github.com/humanwhocodes/paged-media/blob/main/docs/support.md), which tests actual PDF output rather than merely CSS syntax recognition.

It explicitly identifies blank-page insertion for `left` and `right` breaks as a feature that parses successfully but does not render correctly. <Cite ref="turn653124search3"/>

So this is not something peculiar to your XHTML document, EPUB-FXL workflow or ungoogled-chromium.

## 2. A minimal reproducible test case

You can reduce the entire problem to this:

There is no overflow, complex layout, XHTML namespace, empty element or conflicting CSS declaration involved.

<box border radius="lg" padding={3} gap={3}>
  **Expected behavior**
  <row justify="center" gap={2}>
    {#each [1,0,3,0,5] as n,i}
      <box flex={1} gap={1}>
        <svg viewBox="0 0 60 85" width="100%">
          <rect x="1" y="1" width="58" height="83" rx="2" fill={n?"#94a3b8":"none"} fillOpacity=".15" stroke="#94a3b8" strokeDasharray={n?"none":"3 3"}/>
          <text x="30" y="45" textAnchor="middle" fontSize="11" fill="currentColor">{n?"Page "+n:"Blank"}</text>
        </svg>
        <caption textAlign="center">{i+1}</caption>
      </box>
    {/each}
  </row>
  <divider/>
  **Behavior with incomplete Chromium support**
  <row gap={2}>
    {#each [1,3,5] as n,i}
      <box width="18%" gap={1}>
        <svg viewBox="0 0 60 85" width="100%">
          <rect x="1" y="1" width="58" height="83" rx="2" fill="#94a3b8" fillOpacity=".15" stroke="#94a3b8"/>
          <text x="30" y="45" textAnchor="middle" fontSize="11" fill="currentColor">Page {n}</text>
        </svg>
        <caption textAlign="center">{i+1}</caption>
      </box>
    {/each}
  </row>
</box>

If Chromium produces three physical pages instead of five, that isolates the missing functionality.

## 3. Evidence from Chromium's own source code

More interestingly, I found an explicit TODO in Chromium's historical Blink layout engine source code, in the function `LayoutBlockFlow::ApplyForcedBreak()`:

> TODO(mstensho): honor breakValue. There are different types of forced breaks.

The subsequent comment explains that the implementation simply advances to the next fragmentainer instead of finding the next appropriate left or right page.

[View the relevant Chromium C++ source code](https://chromium.googlesource.com/chromium/src/%2B/d5698f682d8b2742017df6c81e0bd8e6a3063189/third_party/blink/renderer/core/layout/layout_block_flow.cc). <Cite ref="turn872506search6"/>

This is historical source code, not necessarily the code path used in Chromium 152, but it establishes that this limitation was known to Chromium developers.

## 4. Why is this allowed by the specification?

There is an unfortunate historical loophole in [CSS 2.2, section 13.3.1](https://www.w3.org/TR/CSS22/page.html#page-breaks):

> A conforming user agent may interpret the values 'left' and 'right' as 'always'.

<Cite ref="turn872506search4"/>

However, the newer [CSS Fragmentation Module Level 3](https://www.w3.org/TR/css-break-3/#break-between) specifies the actual parity-preserving behavior.

In my opinion, MDN should mark this feature as **partially supported**, with a compatibility note explaining that Chromium does not necessarily enforce page parity.

A green compatibility indicator without such a qualification is misleading.

## 5. Can you trick Chromium into doing this with pure CSS?

Unfortunately, I don't know of a reliable way.

I've considered the following potential approaches:

| CSS mechanism | Limitation |
|----|----|
| `break-before: left/right` | Incomplete implementation |
| `break-after: left/right` | Same underlying problem |
| `break-before: recto/verso` | No reliable alternative |
| `@page :left/right` | Styles existing pages |
| `@page :blank` | Cannot create pages |
| `counter(page)` | Cannot control element layout conditionally |
| `:nth-child(2n)` | Counts DOM elements, not printed pages |
| `:has()` | Cannot query pagination results |
| Named pages | Cannot enforce physical parity |
| `::before` / `::after` | Cannot conditionally generate a page based on physical parity |
| Container queries | Cannot query the number of printed fragments |

The fundamental missing capability is the ability to select an HTML element based on the physical page on which it is rendered.

Something like this would solve your problem, but **the following is hypothetical CSS and does not exist**:

## 6. What I would do in your project

I would keep your implementation exactly as simple as intended:

No JavaScript. No dependencies. No polyfills. No approximate height calculations.

Then report the implementation limitation upstream:

- [Chromium issue tracker](https://issues.chromium.org/)
- [MDN browser compatibility data issues](https://github.com/mdn/browser-compat-data/issues)

The minimal three-element example above should make a good bug report.

I couldn't verify a currently open Chromium issue specifically tracking this limitation, nor have I executed Chromium 152 myself, so I cannot establish whether a fix is already planned.

**Ultimately, your original CSS is already the correct solution.** You shouldn't need a 300 KB JavaScript library to implement two CSS declarations. The missing functionality belongs in the browser's pagination engine, not in your EPUB generator.

## Prompt:

12/5/2026, 8:24:56 PM

ok, so this is a chrome bug \>: (  
can you reduce the 300KB paged.polyfill.js to implement only the polyfill for `break-before: right;` and `break-before: left;`? can we get it down to (lets say) 50KB (unminified)?

## Response:

12/5/2026, 8:25:04 PM

Yes, we could aim for a standalone polyfill under **50 KB of unminified JavaScript**, specifically for `break-before: left` and `break-before: right`.

However, I would approach this differently from simply stripping features out of Paged.js. Much of its complexity comes from implementing its own pagination engine, which is precisely what makes reliable page-parity enforcement possible.

For your OCR fulltext documents, we can make substantially stronger assumptions than a general-purpose pagination engine:

- Fixed paper dimensions and margins.
- Ordinary block-level text containers.
- Explicit original page boundaries (`div.page`).
- Content that is allowed to overflow across multiple physical pages.
- No need to implement running headers, footnotes, cross-references or other advanced paged-media features.

That makes a much smaller implementation feasible.

## A better approach: reuse Chromium's column fragmentation engine

Instead of implementing pagination from scratch, we can exploit CSS multi-column layout.

Chromium already knows how to fragment content into columns of a specified height. Columns and printed pages share much of the CSS fragmentation machinery.

We can therefore:

1.  Create an invisible measurement container.
2.  Give its columns exactly the dimensions of the printable page area.
3.  Let Chromium fragment the content into columns.
4.  Count the resulting columns.
5.  Insert a blank page whenever the column count is even.

<box border radius="lg" padding={3} gap={3}>
  <caption>Original OCR page 5 - overflowing content</caption>
  <svg viewBox="0 0 320 150" width="100%">
    <rect x="10" y="5" width="86" height="138" rx="2" fill="#94a3b8" fillOpacity=".12" stroke="#94a3b8"/>
    {#each Array.from({length:22}) as _,i}
      <rect x="20" y={13+i*5.6} width={i%5===4?40:65} height="2.4" fill="#94a3b8"/>
    {/each}
    <path d="M110 75 H139 M132 69 L139 75 L132 81" stroke="currentColor" fill="none" strokeWidth="1.5"/>
    {#each [0,1] as n}
      <rect x={151+n*81} y="25" width="74" height="100" rx="2" fill="#94a3b8" fillOpacity=".12" stroke="#94a3b8"/>
      {#each Array.from({length:n===0?16:6}) as _,i}
        <rect x={158+n*81} y={32+i*5.5} width={i%5===4?35:59} height="2.4" fill="#94a3b8"/>
      {/each}
      <text x={188+n*81} y="138" textAnchor="middle" fontSize="10" fill="currentColor">Column {n+1}</text>
    {/each}
  </svg>
  <divider/>
  <caption>Resulting print layout</caption>
  <row justify="center" gap={2}>
    {#each ["Original 5","Continued 5","Inserted blank","Original 6"] as n,i}
      <box flex={1} gap={1}>
        <svg viewBox="0 0 70 95" width="100%">
          <rect x="1" y="1" width="68" height="93" rx="2" fill="#94a3b8" fillOpacity={i===2?0:.12} stroke="#94a3b8" strokeDasharray={i===2?"4 3":"none"}/>
          {#if i!==2}
            {#each Array.from({length:i===1?5:i===3?0:12}) as _,j}
              <rect x="8" y={10+j*5.5} width="54" height="2.5" fill="#94a3b8"/>
            {/each}
          {:else}
            <text x="35" y="48" textAnchor="middle" fontSize="10" fill="currentColor">Blank</text>
          {/if}
        </svg>
        <text size="xs" textAlign="center">{n}</text>
        <caption textAlign="center">Page {i+5}</caption>
      </box>
    {/each}
  </row>
</box>

This should be more accurate than simply dividing the element's height by the printable page height, because Chromium performs actual fragmentation, including line breaks and paragraph splitting.

## Proof-of-concept implementation

Here is a dependency-free implementation specifically adapted to your XHTML structure.

### CSS

### JavaScript

This is only a few kilobytes of unminified JavaScript, with no external dependencies.

## Limitations

I would consider this a proof of concept rather than a finished polyfill. I have not tested it against your Chromium version or your complete book.

In particular:

- Column fragmentation and page fragmentation are not necessarily identical.
- The printable dimensions are currently hardcoded for A5 with 10 mm margins.
- Horizontally overflowing content could distort the column count.
- Different print margins or scaling selected by the user could invalidate the measurements.
- It handles your `.page.odd` and `.page.even` classes rather than arbitrary CSS selectors containing `break-before`.

## How small could a proper implementation be?

| Implementation                             | Estimated unminified size |
|--------------------------------------------|--------------------------:|
| Simple height-based workaround             |                    1-3 KB |
| Column-fragmentation workaround            |                    3-5 KB |
| Specialized OCR document pagination engine |                  10-30 KB |
| General-purpose parity polyfill            |     Potentially 30-50+ KB |
| Full Paged.js                              |      Approximately 300 KB |

These are engineering estimates, not measured bundle sizes.

For your `hocr-to-epub-fxl` project, I would investigate the multi-column approach first. It delegates the difficult fragmentation work to Chromium itself instead of reimplementing it in JavaScript.

If that proves insufficiently reliable, the next step would be a small pagination engine that explicitly splits the DOM into physical pages before printing. That would give us control over parity rather than trying to predict Chromium's native print pagination.

**The 50 KB target seems quite reasonable for your specialized use case.** A fully standards-compliant polyfill for arbitrary HTML, however, is a substantially different problem.

## Prompt:

12/6/2026, 8:22:11 AM

# Selected text:

## Selection 1

3.  Evidence from Chromium's own source code

## My request:

> 3\. Evidence from Chromium's own source code

help me assess the current implementation status in chromium

i have found

    src $ rg EBreakBetween::kLeft third_party/blink/renderer/core/layout/
    third_party/blink/renderer/core/layout/fragmentation_utils.cc
    57:    case EBreakBetween::kLeft:
    164:  if (break_value == EBreakBetween::kLeft ||

[<https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/layout/fragmentation_utils.cc>](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/layout/fragmentation_utils.cc)

with

    // At a class A break point [1], the break value with the highest precedence
    // wins. If the two values have the same precedence (e.g. "left" and "right"),
    // the value specified on a latter object wins.
    //
    // [1] https://drafts.csswg.org/css-break/#possible-breaks
    inline int FragmentainerBreakPrecedence(EBreakBetween break_value) {
      // "auto" has the lowest priority.
      // "avoid*" values win over "auto".
      // "avoid-page" wins over "avoid-column".
      // "avoid" wins over "avoid-page".
      // Forced break values win over "avoid".
      // Any forced page break value wins over "column" forced break.
      // More specific break values (left, right, recto, verso) wins over generic
      // "page" values.

      switch (break_value) {
        default:
          NOTREACHED();
        case EBreakBetween::kAuto:
          return 0;
        case EBreakBetween::kAvoidColumn:
          return 1;
        case EBreakBetween::kAvoidPage:
          return 2;
        case EBreakBetween::kAvoid:
          return 3;
        case EBreakBetween::kColumn:
          return 4;
        case EBreakBetween::kPage:
          return 5;
        case EBreakBetween::kLeft:
        case EBreakBetween::kRight:
        case EBreakBetween::kRecto:
        case EBreakBetween::kVerso:
          return 6;
      }
    }

and

    bool IsForcedBreakValue(const ConstraintSpace& constraint_space,
                            EBreakBetween break_value) {
      if (constraint_space.ShouldIgnoreForcedBreaks())
        return false;
      if (break_value == EBreakBetween::kColumn)
        return constraint_space.BlockFragmentationType() == kFragmentColumn;
      // TODO(mstensho): The innermost fragmentation type doesn't tell us everything
      // here. We might want to force a break to the next page, even if we're in
      // multicol (printing multicol, for instance).
      if (break_value == EBreakBetween::kLeft ||
          break_value == EBreakBetween::kPage ||
          break_value == EBreakBetween::kRecto ||
          break_value == EBreakBetween::kRight ||
          break_value == EBreakBetween::kVerso)
        return constraint_space.BlockFragmentationType() == kFragmentPage;
      return false;
    }

so...

how can i check whether rendering of \`break-before:left\` and `break-before:right` is implemented in chromium?

## Response:

12/6/2026, 8:22:14 AM

> **Searched 1 website**
>
> Worked for 9s

The two functions you found are useful starting points, but neither implements actual page-parity enforcement.

- `FragmentainerBreakPrecedence()` determines which break value wins when multiple break declarations compete at a potential break point.
- `IsForcedBreakValue()` determines whether a particular break value forces a break in the current fragmentation context.

The second function is particularly interesting because it groups `kLeft`, `kRight`, `kRecto`, `kVerso` and `kPage` together and returns a boolean. At this point, the distinction between those values is lost in the return value.

That is not necessarily a bug in this function itself. The caller could still retain the original `EBreakBetween` value and use it later.

**What we need to establish is whether the original break value survives long enough to influence the creation of the next physical page.**

## 1. Follow `BreakBeforeChildIfNeeded()`

I checked the current Chromium `main` branch, rather than the historical LayoutBlockFlow implementation mentioned earlier.

The most revealing function is further down in the same file you found:

[fragmentation_utils.cc - `BreakBeforeChildIfNeeded()`](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/layout/fragmentation_utils.cc)

In your checkout, run:

The relevant logic is:

<Cite ref="turn151859view1"/>

**This appears to be where the specific break value is discarded.**

The variable `break_between` still contains the original `kLeft` or `kRight` value, but it is not passed to `BreakBeforeChild()`.

Instead, the function receives only:

Follow that function further down and you will find:

The implementation is designed to retry the child in the next fragmentainer, without distinguishing the requested page side. <Cite ref="turn151859view2"/>

## 2. Inspect the break token

The next relevant file is:

[block_break_token.h](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/layout/block_break_token.h)

<Cite ref="turn151859view0"/>

A break token is essentially a continuation record that tells the layout engine where and how to resume layout in the next fragmentainer.

Notice that this constructor receives a boolean rather than an `EBreakBetween` value. It does not explicitly record the requested page side.

<box border radius="lg" padding={3} gap={1}>
  <caption>Current forced-break information flow</caption>
  <box border radius="md" padding={2} align="center">
    **CSS: `break-before: left`**
    <caption>Specific page-side request</caption>
  </box>
  <row justify="center"><icon name="arrow-down" color="secondary"/></row>
  <box border radius="md" padding={2} align="center">
    **CalculateBreakBetweenValue()**
    <text size="sm">EBreakBetween::kLeft</text>
  </box>
  <row justify="center"><icon name="arrow-down" color="secondary"/></row>
  <box border radius="md" padding={2} align="center">
    **IsForcedBreakValue()**
    <text size="sm">true</text>
  </box>
  <row justify="center"><icon name="arrow-down" color="secondary"/></row>
  <box border={{size:1,color:"#dc2626"}} radius="md" padding={2} align="center">
    **BreakBeforeChild()**
    <text size="sm">is_forced_break = true</text>
    <text color="danger" size="xs">Specific break value no longer passed</text>
  </box>
  <row justify="center"><icon name="arrow-down" color="secondary"/></row>
  <box border radius="md" padding={2} align="center">
    **BlockBreakToken**
    <text size="sm">is_break_before_ = true</text>
    <text size="sm">is_forced_break_ = true</text>
  </box>
  <row justify="center"><icon name="arrow-down" color="secondary"/></row>
  <box border radius="md" padding={2} align="center">
    **Next physical page**
    <caption>No explicit requested parity in the token constructor</caption>
  </box>
</box>

The token does retain the layout node, so theoretically the engine could recover its CSS style later. However, that would not necessarily recover the effective break value, which can also originate from `break-after` on a preceding element or from propagated descendant break values.

## 3. Inspect the actual page creation loop

This is probably the most important file for understanding where the missing feature should be implemented:

[paginated_root_layout_algorithm.cc](https://github.com/chromium/chromium/blob/main/third_party/blink/renderer/core/layout/paginated_root_layout_algorithm.cc)

Look at:

The algorithm maintains a zero-based `page_index`, creates a page container, obtains its continuation token, increments the page index and repeats until layout is complete. <Cite ref="turn284439view1"/>

In your local checkout:

The important observation is that the main page creation loop contains **no conditional page insertion based on the requested break parity**.

Interestingly, this file already contains a function named:

However, it is associated with out-of-flow layout machinery, not with enforcing `break-before: left/right`.

That existing function might nevertheless be useful as a starting point for implementing the missing functionality.

## 4. Search the entire Blink source tree

Your original `rg` search was limited to the layout directory. I would expand it to include CSS style resolution, printing and tests.

Also search for alternative representations of page parity:

And follow the break-token creation chain:

One thing to be careful about: you will probably find code implementing `@page :left` and `@page :right`.

That is a separate feature. Chromium can correctly determine the parity of an existing page for CSS style matching without implementing parity-aware page creation.

## 5. Check Chromium's regression tests

This is another way to assess implementation status, without having to understand the entire layout engine.

Search for tests that exercise the relevant CSS values:

Search filenames as well:

Then check Chromium's test expectations:

Pay particular attention to tests under:

A test that verifies the computed CSS property is insufficient. You want a rendering test that actually requires an additional blank physical page.

A failing rendering test would be particularly useful when submitting a Chromium patch.

## 6. Investigate the implementation history with Git

Since you already have a Chromium checkout, you can investigate when support for these values was introduced.

Search commit messages:

And investigate the specific function that discards the break value:

This may lead you to the original Chromium issue or code review, including discussions about which parts of the specification were intentionally deferred.

## 7. Where a Chromium patch would likely be needed

Based on the source code, I would investigate modifications to these components:

| File | Potential responsibility |
|----|----|
| `fragmentation_utils.cc` | Preserve the effective forced-break value |
| `box_fragment_builder.cc` | Propagate the requested page side |
| `block_break_token.h` | Carry the page-side requirement across fragmentation |
| `paginated_root_layout_algorithm.cc` | Insert a blank page when necessary |
| CSS page selector machinery | Ensure inserted pages receive appropriate styles |
| `web_tests/` | Add rendering regression tests |

Conceptually, the missing logic would look something like this:

A proper implementation would also need to account for right-to-left documents, `recto` and `verso`, first-page breaks, page counters, named pages and nested fragmentation contexts.

The important detail is that inserting a blank page must not consume any of the document content waiting to be laid out on the next page.

## 8. Current implementation status

Based on the current `main` branch source I inspected:

| Functionality | Status |
|----|----|
| Parsing `break-before: left/right` | <text color="success">Implemented</text> |
| Representing distinct break values internally | <text color="success">Implemented</text> |
| Resolving conflicting break values | <text color="success">Implemented</text> |
| Recognizing forced page breaks | <text color="success">Implemented</text> |
| Preserving the requested side through the examined forced-break path | <text color="danger">Missing</text> |
| Inserting blank pages to enforce parity in the examined pagination loop | <text color="danger">Missing</text> |
| Styling existing left/right pages | <text color="success">Implemented</text> |

**The strongest evidence is in `BreakBeforeChildIfNeeded()`: Chromium calculates the correct `EBreakBetween` value and then reduces it to a generic forced break before passing it downstream.**

This is considerably stronger evidence than the historical TODO we discussed earlier.

I inspected the current upstream source, but have not compiled Chromium, run its regression tests or exhaustively traced every alternative layout path. The proposed patch locations are therefore preliminary engineering guidance, not a verified patch.

Nevertheless, your observed rendering behavior is entirely consistent with the current source code.

## Prompt:

12/6/2026, 8:55:52 AM

yay! i have turned your code into a polyfill:

[<https://github.com/milahu/css-break-before-polyfill>](https://github.com/milahu/css-break-before-polyfill)

now help me fix this fixme:

    // FIXME parse pageWidth and pageHeight from page style
    // @media print {
    //     @page {
    //         size: A5 portrait;
    //         margin: 10mm;
    //     }
    // }
    const pageWidth = "128mm";
    const pageHeight = "190mm";

## Response:

12/6/2026, 8:55:55 AM

> **Searched 2 websites**
>
> Worked for a few seconds

You can use the browser's **CSS Object Model (CSSOM)** to extract the `@page` declarations directly from the document's stylesheets.

Chromium exposes these declarations through `CSSPageRule`, including its `style` property, so you don't need to implement a CSS parser or use regular expressions to parse entire stylesheets.

There are three parts to solving your FIXME:

1.  Find the applicable `@page` rules, including those nested inside `@media print`.
2.  Resolve the paper size, orientation and margins.
3.  Calculate the printable content dimensions.

The third part can be delegated to the browser's own CSS length calculation machinery using `calc()`.

## 1. Extract the `@page` styles

The relevant API is [`CSSPageRule`](https://developer.mozilla.org/en-US/docs/Web/API/CSSPageRule), which exposes:

- `rule.selectorText` - for example, `""`, `":left"`, `":right"` or `":first"`.
- `rule.style` - the CSS declaration block containing `size`, `margin`, etc. <Cite ref="turn156637view1"/>

We can recursively traverse the stylesheets, including nested `@media` rules and imported stylesheets.

Since your polyfill runs in the `beforeprint` event, `matchMedia("print")` should be evaluated there, rather than when the script is initially loaded. This behavior should be tested across your target browsers.

## 2. Parse the `size` descriptor

Unfortunately, CSSOM does not automatically convert named paper sizes such as `A5` into absolute lengths. We need a small lookup table.

The good news is that the CSS specification defines only a handful of named paper sizes. <Cite ref="turn156637view2"/>

Examples:

| Input          | Width   | Height  |
|----------------|---------|---------|
| `A5`           | `148mm` | `210mm` |
| `A5 portrait`  | `148mm` | `210mm` |
| `A5 landscape` | `210mm` | `148mm` |
| `landscape A4` | `297mm` | `210mm` |
| `letter`       | `8.5in` | `11in`  |
| `15cm 20cm`    | `15cm`  | `20cm`  |
| `6in`          | `6in`   | `6in`   |

This handles the common size syntax, although it does not yet tokenize complex length expressions such as `calc()`.

## 3. Resolve the page margins

Here is a useful trick: **you don't need to parse the `margin` shorthand yourself.**

The browser already expands shorthand declarations into their individual longhand properties.

For example, given:

You can simply access:

We can also implement a small cascade for generic `@page` rules, respecting source order and `!important`.

This also handles declarations distributed across multiple rules:

## 4. Calculate the printable dimensions

Now we can combine everything:

Using `calc()` means that you don't have to implement conversions between `mm`, `cm`, `in`, `pt` and `px`.

For your example:

The result is:

Which is equivalent to your original hardcoded values.

<box border radius="lg" padding={3} gap={2}>
  <svg viewBox="0 0 340 280" width="100%">
    <rect x="95" y="24" width="148" height="210" fill="#94a3b8" fillOpacity=".08" stroke="currentColor" strokeOpacity=".6"/>
    <rect x="105" y="34" width="128" height="190" fill="#94a3b8" fillOpacity=".25" stroke="#94a3b8" strokeDasharray="4 3"/>
    <g stroke="currentColor" strokeWidth=".8" opacity=".7">
      <path d="M95 17 H243 M95 13 V21 M243 13 V21"/>
      <path d="M251 24 V234 M247 24 H255 M247 234 H255"/>
      <path d="M105 120 H233 M105 116 V124 M233 116 V124"/>
      <path d="M169 34 V224 M165 34 H173 M165 224 H173"/>
      <path d="M95 229 L65 251 H25" fill="none"/>
    </g>
    <g fontSize="11" fill="currentColor">
      <text x="169" y="11" textAnchor="middle">148 mm</text>
      <text x="261" y="133">210 mm</text>
      <text x="169" y="113" textAnchor="middle">128 mm</text>
      <text x="181" y="184" transform="rotate(-90 181 184)">190 mm</text>
      <text x="25" y="265">10 mm margins</text>
    </g>
  </svg>
  <grid columns={2}>
    <grid-item>
      <caption>pageWidth</caption>
      <title size="xl" color="default">128 mm</title>
    </grid-item>
    <grid-item>
      <caption>pageHeight</caption>
      <title size="xl" color="default">190 mm</title>
    </grid-item>
  </grid>
</box>

## 5. Integrate it into your polyfill

Replace:

With:

But make sure this is executed **inside `preparePrint()`**, not at script initialization.

You can pass the dimensions to `createMeasurer()`:

And modify its signature accordingly:

Your existing CSS template literals should work with `calc()` expressions without modification.

## 6. Remaining limitations

There are a few edge cases worth documenting in your repository.

| Feature | Supported by this implementation |
|----|----|
| Named paper sizes | Yes |
| Explicit paper dimensions | Yes |
| Portrait / landscape | Yes |
| Margin shorthand | Yes |
| Mixed absolute CSS units | Yes |
| Nested `@media print` | Yes, subject to print media activation |
| Multiple generic `@page` rules | Yes |
| `!important` | Yes, for the simplified cascade |
| `@page :left` / `:right` | Not yet |
| `@page :first` | Not yet |
| Named page selectors | Not yet |
| Cascade layers | Not yet |
| Percentage margins | Not yet |
| `size: auto` | No |
| User-selected printer margins | No |
| Cross-origin stylesheets without CSSOM access | No |

The last few limitations are particularly important because browsers do not expose the actual print dialog settings through a standard JavaScript API.

For percentage margins, we would also need to resolve the percentages against the paper dimensions rather than passing them directly into the measurement container.

For unspecified margins, the `0px` fallback is an implementation choice, not necessarily the browser's actual default print margin.

## 7. Supporting mirrored margins later

For your original book-scanning use case, this configuration is easy to accommodate:

Both page sides have identical printable dimensions:

So you only need one measurement container, even though the actual margins differ.

If the total margins differ between left and right pages, however, your multi-column measurement algorithm would need additional work, since ordinary CSS columns all have the same dimensions.

------------------------------------------------------------------------

I see that your [repository](https://github.com/milahu/css-break-before-polyfill) is already down to **4.07 KB unminified and 1.67 KB minified**. That's considerably smaller than our original 50 KB target. <Cite ref="turn156637view0"/>

The CSSOM-based implementation should add only a few kilobytes and requires no dependencies. I haven't executed this code in Chromium or LibreWolf, so the print-event timing and CSSOM serialization behavior still need testing.

### Relevant documentation

- [CSSPageRule](https://developer.mozilla.org/en-US/docs/Web/API/CSSPageRule)
- [CSSPageRule.style](https://developer.mozilla.org/en-US/docs/Web/API/CSSPageRule/style)
- [CSS @page size descriptor](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page/size)
- [CSS Paged Media Module Level 3](https://drafts.csswg.org/css-page-3/)

## Prompt:

12/6/2026, 9:06:08 AM

no, that throws

    css-break-before-polyfill.js:77 Uncaught Error: Unknown physical page size: auto
    parsePageSize @ css-break-before-polyfill.js:77
    getPageDimensions @ css-break-before-polyfill.js:123
    createMeasurer @ css-break-before-polyfill.js:135
    preparePrint @ css-break-before-polyfill.js:179

but i have set the page size with

    <style>
    @media print {
        @page {
            size: A5 portrait;
        }

so the page size should not be "auto"

## Response:

12/6/2026, 9:06:11 AM

The likely culprit is this condition in my `getPageRules()` implementation:

I incorrectly assumed that the print media query would already be active when the `beforeprint` event fires.

If `matchMedia("print").matches` is still `false` during `beforeprint`, the function skips your entire `@media print` block. Consequently, it never encounters your `@page` rule, and `getPageDimensions()` falls back to `"auto"`.

You can verify this with:

## Fix

Since we are explicitly collecting styles for printing, we should evaluate media queries for the intended medium rather than the currently active medium.

Add this helper:

Then replace `getPageRules()` with:

## Debugging

You can now inspect the collected rules directly, without opening the print dialog:

For your example, this should output:

And:

should return the calculated dimensions.

## An even simpler fix

If you don't care about distinguishing between different media queries for now, you can simply **remove the media-query filtering entirely** from `getPageRules()`.

An `@page` rule is inherently intended for paged media anyway. In most ordinary stylesheets, this will work just fine.

The `matchesPrintMedia()` helper above is deliberately lightweight and is not a fully compliant media-query evaluator. For example, it cannot reliably evaluate `print and (min-width: 100mm)` against the intended paper size.

I haven't reproduced your exception locally, so the debugging snippet is worth running to confirm the diagnosis. But the important architectural correction is that **collecting print styles should not depend on whether the browser has already activated print media.**

## Prompt:

12/6/2026, 9:11:16 AM

# Selected text:

## Selection 1

return part === "print" \|\|  
part === "all" \|\|  
part === "not screen" \|\|  
matchMedia(part).matches &&  
!/\bscreen\b/.test(part);

## My request:

that expression is too cryptic. i guess this should be

            return (
                part === "print" ||
                part === "all" ||
                part === "not screen" ||    
                (matchMedia(part).matches && !/\bscreen\b/.test(part))
            );

right?

## Response:

12/6/2026, 9:11:17 AM

Yes, exactly. Your version is **semantically identical and more readable**.

In JavaScript, `&&` has higher operator precedence than `||`, so the inner parentheses are technically redundant, but they make the intended grouping explicit.

The outer parentheses also allow the expression to begin on a new line without triggering JavaScript's automatic semicolon insertion (ASI) after `return`.

I would use your version.

------------------------------------------------------------------------

Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)
