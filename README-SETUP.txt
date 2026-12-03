DAN SA'A FX — PWA setup for GitHub Pages

FILES IN THIS PACKAGE
- manifest.webmanifest
- service-worker.js
- icons/icon-192.png
- icons/icon-512.png

1) Put these files in the SAME GitHub repository as your app:
   index.html
   manifest.webmanifest
   service-worker.js
   icons/icon-192.png
   icons/icon-512.png

2) In index.html, inside <head>, add:
   <meta name="theme-color" content="#0A1524" />
   <link rel="manifest" href="./manifest.webmanifest" />
   <link rel="apple-touch-icon" href="./icons/icon-192.png" />

3) Before </body> in index.html, add:
   <script>
     if ("serviceWorker" in navigator) {
       window.addEventListener("load", () => {
         navigator.serviceWorker.register("./service-worker.js")
           .catch((error) => console.error("Service worker registration failed:", error));
       });
     }
   </script>

4) Save your existing trading journal code as index.html. Keep its existing React code.
   Upload all files to the repository's main branch.

5) On GitHub, open the repository:
   Settings → Pages → Build and deployment
   Source: Deploy from a branch
   Branch: main
   Folder: /(root)
   Press Save. Wait for GitHub Pages to publish.

6) Open the published HTTPS website in Chrome on Android.
   Use Chrome's ⋮ menu → Install app (or Add to Home screen).
   Confirm installation.

IMPORTANT
- GitHub Pages sites are public. Do not put passwords, account credentials, broker logins,
  private API keys, or sensitive personal information in the repository.
- Your current journal stores trades in browser localStorage. Data stays in that browser/device;
  it does not automatically sync to another phone. Export/backup is recommended.
- The service worker caches the app shell. The first visit and external React/CDN/font files
  still need internet; offline operation may be limited if those external files were not loaded.
- If the GitHub repository is a project repository (not username.github.io), the ./ paths
  in this package are intentional so the app works under /repository-name/.

GitHub Pages guide:
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

PWA installability guide:
https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
