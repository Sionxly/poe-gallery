# The Unseen Gallery — HTML-first edition

**An online literary art gallery** built with HTML, Tailwind CSS v4, a little TypeScript, and Vite. No React, no databases, and no complicated TypeScript data files.

The experience remains **Read → Imagine → Reveal**. Visitors read literature, explore literary techniques, write or sketch their own interpretations, then choose when to see your artwork.

## Start the website

Open this folder in VS Code, open its terminal, and enter:

```bash
npm install
npm run dev
```

Then visit the address Vite prints (usually http://localhost:5173).

To check your project before publishing:

```bash
npm run typecheck
npm run build
```

## The three files you need to know

| File | What you edit |
| --- | --- |
| **`index.html`** | **MOST of your work:** homepage text, exhibit cards, About page, entire *Annabel Lee* poem, descriptions, techniques, artist reflection, and artwork image. |
| **`src/style.css`** | Colors, fonts, responsive design, and the Tailwind CSS import. You can also add Tailwind utility classes directly to elements in `index.html`. |
| `src/main.ts` | Small interactive features: navigation, collection filter, notes stored in the browser, reveal button, and sketch canvas. You should rarely need to edit this file. |

There is **no `src/data.ts` anymore**. The website's literary content is real HTML, not generated from TypeScript.

### How the HTML is organized

Open `index.html` and use **Ctrl+F / Cmd+F** to search for these comments:

- `PAGE 1: HOME` — headline, introductory text, and featured artwork cards.
- `PAGE 2: COLLECTION` — the seven exhibit cards and their links.
- `PAGE 3: ABOUT` — your project's purpose, written in paragraphs.
- `EXHIBIT 01: ANNABEL LEE` — the original poem, examples of literary techniques, reflection prompt, and your artistic interpretation.
- `EXHIBIT 02` through `EXHIBIT 07` — empty exhibits, ready to become the other four poems and two short stories.

The `data-page` labels are what the very small navigation script uses to select a page. **Keep each `data-page` value and each card's `href` matching**. For example:

```html
<a href="#/exhibit/exhibit-02">My second poem</a>

<main data-page="exhibit-02" hidden>
  <h1>My second poem</h1>
  ...
</main>
```

`hidden` is intentional. JavaScript shows the selected page when the visitor clicks a link. All pages live in `index.html` to make editing easier.

### Change an exhibit title

Find the exhibit card in the **COLLECTION** section. Update its title and author:

```html
<h3>My Favorite Poem</h3>
<p>The Author's Name</p>
```

Also update the same exhibit's `<h1>` and author inside its `EXHIBIT 02` section. If you want its new title on the homepage, also change its featured card. Change only the visible text — you do not need to change TypeScript.

### Add a literary technique

Inside the *Annabel Lee* section, you will find native HTML `<details>` elements like this:

```html
<details class="technique-item">
  <summary>Imagery</summary>
  <div class="technique-copy">
    <p>The poet uses sensory details to build a vivid scene.</p>
  </div>
</details>
```

This is already interactive **without TypeScript**: clicking the heading opens or closes it. Copy a whole `<details>` block to add another technique.

### Add your own art

1. Export your iPad artwork as `.webp`, `.jpg`, or `.png`.
2. Put it in `public/art/`, for example `public/art/annabel-lee.webp`.
3. Find `TO ADD YOUR OWN ART` in `index.html`.
4. You'll see this image tag:

   ```html
   <img class="uploaded-art" src="./art/annabel-lee.webp"
        alt="Replace this with a description of your artwork" hidden />
   ```

5. Remove `hidden` from the `<img>` tag, and **add** `hidden` to the `<div class="unfilled-art art-sea">` placeholder immediately below it.
6. Replace the sample artist reflection (clearly marked) with your own explanation of how your artwork connects to the poem. Add accurate alt text describing your actual image.

The artwork stays invisible to visitors until they click **Reveal my interpretation**. The hero and exhibit cards use abstract CSS shapes, not your final painting, so they won't spoil your interpretation.

### Complete the remaining six exhibits

Each has its own clearly marked HTML area. They start as coming-soon sections. Once you've chosen a poem or short story, edit its title, author, description, and content there. Use the Annabel Lee section as a reference for building out the full Read → Imagine → Reveal experience. If you copy the full Annabel Lee exhibit layout into another section, keep the `data-*` attributes on its writing, reveal, and canvas controls. On the new `<main>`, set `data-exhibit="exhibit-02"` (using its own ID). Change copied HTML element IDs and matching `for` / `aria-controls` attributes so that IDs remain unique on the page. The TypeScript then works for the new exhibit **without modification**.

**Copyright reminder:** *Annabel Lee* (1849) is public domain. For newer, copyrighted works, only include text you have permission to reproduce, or link readers to an authorized copy and use excerpts within applicable rights.

## What TypeScript does (and doesn't do)

In `src/main.ts`, the numbered comments tell you what each part does:

1. Shows the correct HTML page when the address changes.
2. Opens the mobile menu.
3. Filters seven cards by their `data-kind="poem"` or `data-kind="story"` attributes.
4. Saves the visitor's private written reflection to **their own browser**, not to a server.
5. Shows or hides the artist's interpretation.
6. Provides the optional drawing canvas and a PNG download.

The canvas drawing does not persist between visits unless visitors save the PNG. Visitors can always write instead if they cannot use the drawing surface. The reflection never leaves their device.

## Publish with GitHub Pages

The project retains the GitHub Actions workflow at `.github/workflows/deploy.yml`. Create a GitHub repository, push this folder to the `main` branch, then go to **Settings → Pages → Build and deployment** and select **GitHub Actions**. The workflow builds and publishes the site whenever you push to `main`.

For example, after creating an empty repository on GitHub:

```bash
git init
git add .
git commit -m "Build my literary gallery"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

Replace `YOUR-USERNAME` and `YOUR-REPO` with your real repository information.

**Why are the page links written like `#/collection`?** The `#` keeps navigation working with GitHub Pages without needing a server. The small TypeScript file responds to the link; the content itself stays ordinary HTML.

## References

- Public-domain poem: https://poets.org/poem/annabel-lee
- Tailwind Vite integration: https://tailwindcss.com/docs/installation/using-vite
- Vite: https://vite.dev/guide/

---

**Remember:** the seven literary selections, interpretations, artwork, and artist statements are yours. The sample reflection must be rewritten in your own voice before presentation.
