# Portfolio website

A plain HTML and CSS site, ready for GitHub Pages. No build step.

## Files

- `index.html`: home page (intro, featured projects, research, other work, about, contact)
- `exergame.html`, `wearable.html`, `workshop.html`: case studies
- `style.css`: all the styling
- `images/`: put your photos here

## Filling it in

- Text with a **yellow highlight** is a placeholder. Replace it with your own words, then remove the `class="todo"` around it. When none are left, you can delete the `.todo` rule in `style.css`.
- Dashed boxes are picture slots. Replace each `<div class="slot">…</div>` with
  `<img class="shot" src="images/your-file.jpg" alt="What the picture shows">`.
- Search for `FIGMA_LINK`, `LINKEDIN_LINK`, `TRAILER_LINK` and `STRAVA_LINK` and paste your links. Change `you@example.com` to your email.
- Videos: on YouTube, click Share, then Embed, and copy the video ID from the link. In the case page, replace the dashed "Video" box with the `<iframe>` line shown in the comment just above it, using your ID.
- Other work galleries: open `gallery.js` and follow the notes at the top. Each picture can have a title, a short line and a video link.
- Add your CV as `cv.pdf` next to `index.html`.

## Publishing on GitHub Pages

1. Create a public repository named `<your-username>.github.io`.
2. Upload all these files to it (Add file → Upload files).
3. In the repository, go to Settings → Pages, and set the source to the `main` branch, folder `/ (root)`.
4. After a minute, the site is live at `https://<your-username>.github.io`.
