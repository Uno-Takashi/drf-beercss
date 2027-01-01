# Limits

- **The HTML is that of REST framework.** That includes what it lacks: labels are not connected with their fields, and
  some icons have no text for screen readers. A stylesheet cannot change that.
- **Errors at choices.** REST framework up to 3.18 does not mark a list of radio buttons or checkboxes with an error,
  so the text below it is grey. In other fields it does not tell errors from help texts, and both are red.
- **Errors on admin pages.** The box that shows them can stay closed in Chrome and Safari, with and without the theme:
  the script of REST framework may start too late for it. The browsable API shows the same errors below its fields.
- **No switch between light and dark on the page.** `COLOR_SCHEME` sets one look for all visitors.
- **The pages of `include_docs_urls` and Swagger UI** have stylesheets of their own and stay as they are.
- **`BrowsableAPIRenderer.code_style`** (Pygments) has the colours that you choose there, in light and dark.
- **Content Security Policy.** REST framework itself has inline scripts and styles. The theme adds none.
- **Fields** are drawn by the theme with the colours and sizes of Beer CSS, and labels stand above them. Beer CSS puts both
  into an element around the field, which REST framework does not have.
- **Checkboxes and radio buttons** are those of the browser in the main colour, for the same reason.
- **The font**, Roboto, is not included. Pages have it where it is installed, and the font of the system otherwise.

The colours are those of Beer CSS: the colour roles of Material Design 3 have the contrast that text needs.

Tested are the engines of Chrome, Firefox and Safari in their current versions on Linux. The stylesheets use
`color-mix()`, `:has()` and cascade layers, which browsers have since December 2023.
