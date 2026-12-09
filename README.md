# Zablon Obel — Personal Portfolio

A responsive, fast, zero-dependency personal portfolio website built with semantic **HTML5**, modern **CSS3**, and **vanilla JavaScript**, ready to deploy directly to **GitHub Pages**.

## Project Structure

```text
portfolio/
├── index.html                   # Main portfolio page
├── css/
│   └── styles.css               # Responsive styles & light/dark themes
├── js/
│   └── main.js                  # Filtering, modal, theme toggle, form validation
├── assets/
│   ├── favicon.svg              # ZO monogram favicon
│   └── images/
│       └── zablon-obel.png      # Profile portrait
├── .nojekyll                    # Tells GitHub Pages to serve files as-is
└── README.md                    # Setup & deployment guide
```

## Quick Customization Checklist

1. **Social Links (`index.html`)**: Search for `https://github.com/` and `https://linkedin.com/` in the Contact section and replace them with your exact profile URLs.
2. **Project Links (`js/main.js`)**: You can add live demo or GitHub repository URLs for Mkulima Connect, Zabu Computers, NexovoFit, 2D Arcade Game, and Java-based Game.
3. **Optional Form Backend**: Because GitHub Pages hosts static sites, the contact form currently validates input and opens a pre-filled email via `mailto:`. To receive form submissions directly without opening an email client, connect a free service like [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/).

## Hosting on GitHub Pages

1. Create a public GitHub repository named either:
   - `<your-github-username>.github.io` (serves at `https://<your-github-username>.github.io/`), **or**
   - `portfolio` (serves at `https://<your-github-username>.github.io/portfolio/`).
2. Push this project folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait 1–2 minutes and refresh the Pages settings page to see your live URL.
