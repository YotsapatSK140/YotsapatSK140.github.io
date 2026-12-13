# Personal webpage

## What to edit

| To change | Edit |
| --- | --- |
| Tabs, Contact me, footnote (all pages) | `assets/js/layout.js` |
| Colors, fonts, spacing (all pages) | `assets/css/style.css` |
| The content of one page | that page's `.html` file |

## Add a new page

1. Create a file next to `index.html`, for example `projects.html`, and paste
   the code below into it.
2. Add a tab for it in `assets/js/layout.js`:

   ```js
   { file: 'projects.html', label: 'Projects' }
   ```

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Projects | Yotsapat Suparanonrat</title>
    <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="assets/css/style.css">
  </head>
  <body>
    <div class="page">
      <nav id="site-nav"></nav>

      <header>
        <h1>Projects</h1>
      </header>

      <main>
        <section>
          <h2>Block title</h2>
          <h3>Item name</h3>
          <p class="meta">Place and date</p>
          <p>Description.</p>
        </section>
      </main>
    </div>

    <footer id="contact"></footer>
    <script src="assets/js/layout.js"></script>
  </body>
</html>
```

Each `<section>` becomes one card. To give its heading an icon, copy the
`<span class="icon">…</span>` part from a heading in `index.html` or
`profile.html`.
