# MBA Portfolio

A responsive portfolio site with a CSS 3D hero and content managed separately from the design.

## Personalize your portfolio

1. Open `content.js`.
2. Replace the sample name, MBA program, intro, experience, education, project descriptions, email, and social links with your own.
3. To add or remove a project or experience entry, add or remove an object in the matching array in `content.js`. Copy an existing object to see the fields to fill in.
4. Save the file and refresh the page.

The résumé link is `resumeUrl` in `content.js`; replace the example URL with a link to your résumé PDF. For an email address, update both `email` and the Email item in `socialLinks`.

## Preview locally

Open `index.html` in a browser, or run a small local server from this folder:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save. GitHub Pages will publish the site at the URL shown in those settings. After that, changes pushed to `main` update the portfolio.

All site content and styling are static files in this repository; no framework, build step, or content-management account is needed.
