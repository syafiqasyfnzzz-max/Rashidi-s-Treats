# A Day Made for You — Birthday Website

A luxury, interactive birthday experience made with HTML, CSS, JavaScript and Three.js.

## Features
- Animated envelope opening and birthday letter.
- Ambient gold particles and cinematic page transitions.
- Procedurally modelled 3D white lily (Three.js).
- One locked food choice and one locked shopping choice.
- WhatsApp share link with the selected itinerary.
- Responsive layout for mobile and desktop.

## Personalise
1. Open `index.html` and edit the birthday letter text inside the `.letter-card`.
2. Open `script.js` and edit `WHATSAPP_NUMBER`.
   - Use international format without `+` or leading zero.
   - Example Malaysian number: `60123456789`.

## Run locally
Open `index.html` in a browser. The 3D lily uses Three.js from jsDelivr, so an internet connection is needed for the flower model and Google Fonts.

## Publish with GitHub Pages
1. Create a public repository, for example `birthday-surprise`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Wait for GitHub Pages to publish the site.

Your URL will be `https://YOUR-GITHUB-USERNAME.github.io/birthday-surprise/`.

## Important: selection locking
The current version stores choices in the visitor's browser using `localStorage`. It locks a category after one selection on that browser, but it is not a secure cross-device lock. To enforce one selection across different devices or prevent clearing browser data, connect a shared backend such as Supabase and enforce a one-time unique record server-side.


## Phone-first bouquet update
This version is tuned for phone screens, with larger touch targets and a more compact mobile layout. The flower scene is now a 3D bouquet of five white lilies with gathered stems, leaves, a wrap and a champagne-gold ribbon.


## Real lily bouquet update
The flower section now uses a photorealistic image asset (`lily-bouquet.jpg`) instead of the procedural low-poly Three.js flower. Keep this image in the same repository folder as `index.html`, `style.css`, and `script.js` when publishing. The bouquet includes natural-looking white lilies, foliage, ivory wrapping and a champagne ribbon.


## Mystery birthday selection cards
All food and shopping cards begin face-down. Tapping one reveals its photo, name and description with a 3D flip, and locks that category. The other cards remain hidden and disabled. The seven card photos are local assets and must be uploaded alongside the HTML/CSS/JS files.
