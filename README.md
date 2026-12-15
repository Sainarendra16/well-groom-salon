# Well Groom Family Salon

## Run locally
Install Node.js 22 LTS (or a compatible recent Node version). Open this folder in VS Code, then run:

```sh
npm install
npm run dev
```

Open the local URL printed in the terminal. To build for hosting run `npm run build`. Publish the `dist` folder to Cloudflare Pages (build command `npm run build`). Hash-based navigation does not need server rewrites.

## Content and limitations
The supplied logo is cropped to remove empty space. Contact information and address are supplied by the client. Photographs are remote Unsplash inspiration images, not actual salon work; verify availability and licensing and replace with approved local images before publication. Fonts also load remotely. No invented prices, reviews or opening hours. Confirm the service list and map pin with the owner. The appointment form opens WhatsApp with a prepared request; it does not confirm bookings or store data. No backend, admin login, or live calendar is included. Edit `src/main.tsx` for content and `src/style.css` for styling.
