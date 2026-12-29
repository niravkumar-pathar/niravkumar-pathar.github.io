# Niravkumar Pathar — Cyber Security Portfolio

A responsive, zero-dependency static portfolio website showcasing **Niravkumar Pathar**'s cyber security profile, skills, GitHub projects, education, and contact links—ready to deploy and add directly to LinkedIn.

## Files

- `index.html` — Main portfolio page with SEO and Open Graph metadata for clean LinkedIn link previews
- `styles.css` — Tactical dark theme (with optional light mode toggle) and responsive layout
- `script.js` — Interactive terminal widget, skill filter tabs, project details modal, copy-to-clipboard email, `mailto:` contact form, theme persistence, and subtle background canvas
- `.nojekyll` — Ensures GitHub Pages serves static files directly

## Preview Locally

Double-click `index.html` in File Explorer, or serve the folder locally:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy Free to Get a Public URL

### Option 1: GitHub Pages (Recommended — matches your `sudo-123` account)
1. Create a **public** repository on GitHub named **`sudo-123.github.io`**.
2. Push this folder to the `main` branch:
   ```powershell
   git init
   git add .
   git commit -m "Initial cyber security portfolio"
   git branch -M main
   git remote add origin https://github.com/sudo-123/sudo-123.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages** and confirm **Source** is set to `Deploy from a branch` (`main` / `/ (root)`).
4. Within 1–2 minutes, your live portfolio link will be:
   **`https://sudo-123.github.io`**

### Option 2: Netlify Drop (No Git needed)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `d:\My Portfolio` folder into the browser.
3. Copy your generated HTTPS URL (you can rename the subdomain in **Site configuration → Change site name**).

### Option 3: Vercel
1. Push the folder to any GitHub repository.
2. Import it at [vercel.com/new](https://vercel.com/new) and click **Deploy**.

## Add the Live Link to LinkedIn

Once you have your live HTTPS URL (for example, `https://sudo-123.github.io`):

1. **Contact info (Website link)**
   - Go to your LinkedIn profile → **Contact info** → click the pencil (Edit) icon → **+ Add website**.
   - Paste your URL and set the type to **Portfolio** (or **Personal**), then click **Save**.
2. **Featured section (Best visibility for recruiters)**
   - On your profile, scroll to **Featured** → click **+** → **Add a link**.
   - Paste your URL, confirm the preview title/description, and click **Save**.
   - *(Tip: If you don't see Featured yet, click **Add profile section → Recommended → Add featured**.)*
3. **Optional — Share a launch post**
   - Create a short post introducing your portfolio with the link and tags like `#CyberSecurity #EthicalHacking #PenetrationTesting #InfoSec`.

## Quick Customization

- To update text, projects, or education: edit `index.html` and the `PROJECT_DETAILS` / `COMMANDS` objects in `script.js`.
- To add a profile photo: replace the `<div class="profile-avatar">` initials block in `index.html` with an `<img>` tag.
- To add a downloadable resume: place `resume.pdf` in this folder and add `<a href="resume.pdf" class="btn btn-secondary" download>Download Resume</a>` in the hero buttons.
