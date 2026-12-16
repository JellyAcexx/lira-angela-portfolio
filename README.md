# A Life in Chapters

A static personal archive. Open `dist/index.html` in a browser to preview it locally.

## Make it yours

- Edit `dist/content.js` to replace the example milestones, gallery images, journal entries, and contact email. Add or remove entries by copying or deleting objects in each list. Image paths can be local, such as `images/my-photo.jpg`, or public URLs.
- Edit `dist/index.html` for your name, introduction, interests, headings, and the hero image description. The sample text is intentionally fictional.
- Change the hero image URL in `dist/styles.css` under `.hero-image`. Put your own images in `dist/images/` and use relative paths if you prefer to keep them with the site.
- Adjust colors and typography in the `:root` variables near the top of `dist/styles.css`. Dark-mode variables appear under `[data-theme=dark]`.
- `dist/app.js` contains the timeline, theme, navigation, and animation behavior.

The contact button opens the visitor's email app; it does not submit a form. Example images load from Unsplash and can be replaced with your own files.

- Edit `dist/projects-data.js` to update project cards and detail pages. Project screenshots are in `dist/images/projects/`.

## Contact details

- Edit `dist/contact-data.js` to add your email, phone number, social profile URLs, and a relative path to your resume PDF. Empty values keep their links disabled.
