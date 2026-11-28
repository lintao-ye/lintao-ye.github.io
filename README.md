# Lintao Ye’s academic homepage

A static homepage with Publications, Teaching, and Service pages. The site has no build step or runtime dependencies.

- Edit biography, news, research interests, selected papers, the Perspective Students section, and contact details in `index.html`.
- Edit the journal and conference lists in `publications.html`.
- Edit the course lists in `teaching.html`.
- Edit the peer review list in `service.html`.
- Edit typography, colors, and responsive layout in `assets/site.css`. The theme uses the visitor’s system setting by default. The header toggle stores their preference in the current browser.

To preview, run `python3 -m http.server 8000` from this directory and visit <http://localhost:8000/>.

For a root GitHub Pages domain, publish these files to a repository named `USERNAME.github.io` under the owning GitHub account. In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, and save. The `.nojekyll` file tells GitHub Pages to serve the files directly. [GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

[Original academic profile](https://sites.google.com/view/lintao-ye) · [Original bibliography](https://sites.google.com/view/lintao-ye/publications) · [Original teaching page](https://sites.google.com/view/lintao-ye/teaching)
