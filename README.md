# Totorest website (clickable prototype)

## Open in VS Code
1. Unzip, then in VS Code choose File > Open Folder and pick `totorest-website`.
2. Install the "Live Server" extension (by Ritwick Dey).
3. Right-click `index.html` and choose "Open with Live Server".

Double-clicking `index.html` also works.

## Files
- `index.html`: header, footer and page shell
- `css/styles.css`: colours (top of file), layout, mobile styles
- `js/app.js`: page content, products, prices, cart and demo checkout
- `images/`: photos

## Common edits (all in js/app.js)
- Pillow name and price: `const P`
- Towel name and price: `const T`
- Delivery options and fees: `const SHIP`
- Questions: `const FAQ` and `const TFAQ`
- Page text: `const pages`
- Real pillow gallery photos: `const PHOTOS`

## Before launch
- Replace sample prices, fees, contacts and "to be confirmed" text.
- Replace temporary stock photos. Keep written permission for the towel photos.
- Confirm the pillow's minimum age and safety testing.
- Have the Privacy Policy and Terms legally reviewed.
- Add real Pesapal payments on a server. Never put API keys in these files.
