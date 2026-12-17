CARSPOTTER - FIRST PROTOTYPE

This is a free, local-first progressive web app prototype.

WHAT WORKS
- Add a photo from camera or photo library.
- Share the photo through the iOS share sheet when supported.
- Enter identification details and save the vehicle.
- Keep saved entries in this browser on this device.
- Search your collection.
- Export a basic JSON record backup.

IMPORTANT LIMITATIONS
- This prototype does not automatically identify vehicles itself.
- "Identify with ChatGPT / Lens" opens the iOS share sheet. Choose ChatGPT or another compatible app if it appears. If it does not, open the photo from Photos manually.
- The current JSON export does NOT include photo binaries. Do not rely on it as a complete photo backup.
- Browser storage can be cleared by iOS. This is a prototype, not yet a robust archive.
- For installation as a Home Screen web app, host these files over HTTPS (GitHub Pages is one free option).

PUBLISH USING GITHUB PAGES
1. Create a GitHub account if you do not already have one.
2. Create a new public repository, e.g. carspotter.
3. Upload all files in this folder to the repository root.
4. In repository Settings > Pages, select Deploy from a branch, choose main and /(root), then Save.
5. Open the generated https://...github.io/... address in Safari on your iPhone.
6. Tap Share > Add to Home Screen.

This prototype intentionally uses no external API keys, paid services, or third-party trackers.
