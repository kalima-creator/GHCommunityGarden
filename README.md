# Gig Harbor Community Garden website (proof of concept)

A plain HTML/CSS site styled after *The Sprout & Trowel* newsletter. It doesn't need any build tools: open `index.html` in a browser to preview it.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | About / Our Roots |
| `giving-back.html` | Food bank plots |
| `events.html` | Calendar of potlucks, garden parties and tutorials |
| `grow.html` | Grow Your Own: tips and videos |
| `newsletter/` | Newsletter archive and Issue 1 |
| `join.html` | Membership form |
| `donate.html` | Donations |

## Upload to GitHub

1. Sign in at github.com and click **New repository** (the **+** at the top right).
2. Name it, for example `ghcg-website`. Set it to **Public** (free GitHub Pages hosting needs a public repo) and click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. Unzip `ghcg-website.zip` on your computer. Open the unzipped folder, select **everything inside it** (not the folder itself), and drag it all into the browser window. GitHub keeps the subfolders.
5. Click **Commit changes**.

## Turn on GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the **main** branch and the **/ (root)** folder, then click **Save**.
3. After a minute or two the site will be live at `https://YOUR-USERNAME.github.io/ghcg-website/`. Share that link.

## Common edits

- **Events:** edit `assets/js/events.js`. Recurring events repeat March through October. The two tutorials are examples, so replace or delete them.
- **Videos:** on `grow.html`, replace each `<div class="video">Video coming soon</div>` with a YouTube embed:
  `<div class="video"><iframe src="https://www.youtube.com/embed/VIDEO_ID" title="Video title" allowfullscreen></iframe></div>`
- **Harvest number:** on `giving-back.html`, change the `~1,000 lb` text.
- **Facebook link:** search the pages for `title="Add the Facebook page link here"` and put the page address in place of `#`.
- **Donate button:** on `donate.html`, replace `href="#"` on the **Donate online** button with your donation page link (for example Zeffy, PayPal or Givebutter).

## Connect the forms

GitHub Pages can't receive form submissions on its own. Until a form service is connected, the membership and newsletter forms just show a thank-you message.

1. Create a free form at https://formspree.io. It gives you an address like `https://formspree.io/f/abcd1234`.
2. In `join.html` and in the footer of each page, replace `https://formspree.io/f/YOUR_FORM_ID` with your address.
3. Submissions will then arrive in your email.

## Photos

The photos came from Issue 1 of the newsletter. They were resized for the web, and their location data was removed.
