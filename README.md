# BOBBY AI — Free-first website starter

A responsive, static website starter for Ram Yadav's BOBBY AI workspace.

## What works now
- Responsive dashboard and navigation
- AI prompt drafting saved in the browser
- Project brief create/edit/delete using browser local storage
- Automation workflow step editor and local saving
- Creative brief templates for image, video/reels and audio
- Clear provider connection states; no fake AI generation or fake workflow execution

## What is not connected
This is a frontend starter, not a complete AI backend. It does not generate real AI text, images, video, audio, publish social posts, or execute automations yet. Those features need a real provider/backend. The website deliberately does not pretend otherwise.

## Free hosting
You can host the static files on GitHub Pages or Cloudflare Pages using their free plans, subject to their current limits and terms. No paid service is required for this static starter.

### GitHub Pages (simple route)
1. Create a GitHub account and a new **public** repository named `bobby-ai`.
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. GitHub will show the public website URL after deployment.

### Cloudflare Pages
1. Create a Cloudflare account and open Workers & Pages → Create → Pages.
2. Connect your GitHub repository, or upload the static assets.
3. Use no build command; set output directory to `/` if using a connected repository.
4. Deploy. The Pages free plan has usage limits and terms that may change.

## Important: keeping it genuinely free
- No paid APIs or subscriptions are configured.
- Free hosting does not mean unlimited AI generation.
- Use only providers that explicitly offer a free tier or run open-source models locally.
- Never put private API keys in `app.js`, HTML, or other public frontend files. Use a secure backend and server-side secrets for any future provider integration.
- Do not enable billing or upgrade a provider unless the owner explicitly chooses to.

## Privacy
The app currently stores prompt drafts, projects and workflow steps in the browser's local storage on the device. It has no login, server database, analytics or cloud sync. The privacy policy link in the footer should be reviewed and updated to match the actual deployed product and data practices before public launch.
