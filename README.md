# Gig Harbor Community Garden website (proof of concept)

A plain HTML/CSS site styled after *The Sprout & Trowel* newsletter. It doesn't need any build tools: open `index.html` in a browser to preview it.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `about.html` | About / Our Roots |
| `giving-back.html` | Food bank plots |
| `events.html` | Calendar of potlucks, garden parties and tutorials |
| `grow.html` | Removed page, now forwards visitors to Videos |
| `videos.html` | Resources: garden tip videos |
| `planting-schedule.html` | Month-by-month planting schedule |
| `what-to-plant.html` | Old page, now forwards visitors to the planting schedule |
| `plant-guide.html`, `plant.html` | Resources: plant cards and one profile page per crop (`plant.html?crop=tomatoes`) |
| `good-neighbours.html` | Resources: companion chart |
| `plot-layouts.html` | Resources: sample 4 × 14 ft plot plans |
| `search-varieties.html` | Removed page, now forwards visitors to the Plant Guide |
| `newsletter/` | Newsletter archive and Issue 1 |
| `join.html` | Membership form |
| `gardener-agreement.html` | Member Agreement & Payment (first under the Membership tab): the agreement, then the card and check/Venmo forms |
| `membership-payment.html` | Old page, now forwards visitors to the payment options on `gardener-agreement.html` |
| `by-laws.html`, `board-members.html`, `board-meeting-minutes.html` | Governance pages (in progress) |
| `donate.html` | Donations |
| `merch.html` | Merch!: links to the garden's Bonfire campaigns |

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

- **Events:** edit `assets/js/events.js`. Recurring events repeat March through October. Add tutorials and other one-off events under `ONE_OFF_EVENTS`.
- **Videos:** on `videos.html`, copy one of the video cards and change the video ID (the part after `embed/`) and the title.
- **Harvest number:** on `giving-back.html`, change the `~1,000 lb` text.
- **Donate button:** on `donate.html`, replace `href="#"` on the **Donate online** button with your donation page link (for example Zeffy, PayPal or Givebutter).

## Merch! page

Bonfire doesn't allow its pages to be embedded, so each product card in `merch.html` links to its own Bonfire campaign (T-shirts, tote bags, mugs). To add a product, copy a card and change its link, picture and name. The product pictures are illustrations in `assets/img/merch/`; swap in Bonfire's product photos if you like.

## Resources pages (called "Grow With Us" in the code comments)

All crop data is in `assets/js/grow-data.js`, shared with the planting schedule. Each crop has its planting months (1 = Jan), the local growing note, growing facts from WSU Extension (EM057E), and good and bad neighbours from university extension research, each with its source. To add a crop or change a month, edit that file. The one-line monthly headlines are at the top of `assets/js/grow.js`. The sample plot plans are plain HTML in `plot-layouts.html` (one grid square = 1 sq ft; 14 across, 4 down). The Resources drop-down menu is repeated in the header of every page.

Plant photos are openly licensed Wikimedia Commons images, linked (not stored) from upload.wikimedia.org. Each crop's `img` and `photo` (author, licence, page link) in grow-data.js say which photo it uses. If a link ever breaks, that crop shows a leaf placeholder. To use your own photo instead, put it in `assets/img/plants/` (for example `tomatoes.jpg`), set `img` to that path and update `photo`.

## Join form → Google Form

The Join page sends each application to the garden's Google Form ("Member Join Form"), so answers show up in that form's Responses tab.

To switch it on, the site needs the hidden ID of each Google Form question:

1. Open the form in Google Forms (edit mode), click the **three-dot menu → Get pre-filled link**.
2. Type an answer in every question (pick any choice, and pick **Other** for "How did you hear about us?"), then click **Get link → Copy link**.
3. The link contains `entry.NNNN=...` once per question. Put each number into `assets/js/join-form.js` under `fields`.
4. If the link shows `__other_option__` for "How did you hear about us?", set `heardOtherIsBuiltIn: true`.

Until the IDs are filled in, the Join button opens the Google Form in a new tab instead, so no application is lost.

Keep these in step with the Google Form, or Google will quietly reject the submission:

- In the Google Form, only **Full Name**, **Cell Phone** and **Email Address** should be required.
- Choice wording on the site must match the Google Form exactly. The site sends "A friend or Neigbor" to match the Google Form's current spelling. If you fix that typo in the Google Form, also change the `value` on that option in `join.html`.

## Photos

The photos came from Issue 1 of the newsletter. They were resized for the web, and their location data was removed.
