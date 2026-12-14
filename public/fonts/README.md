# Local Fonts (`Test Signifier` & `Test Söhne`)

Drop your local `.woff2` files into this folder with these exact names (or adjust the paths in `app/fonts.css`):

- `TestSignifier-Light.woff2` (300)
- `TestSignifier-LightItalic.woff2` (300 italic)
- `TestSignifier-Regular.woff2` (400)
- `TestSignifier-RegularItalic.woff2` (400 italic)
- `TestSohne-Buch.woff2` (400)
- `TestSohne-Kraftig.woff2` (500)

Then uncomment the `@font-face` blocks in `app/fonts.css`. `app/tokens.css` already prioritizes `"Test Signifier"` and `"Test Sohne"` at the front of `--font-serif` and `--font-sans`.
