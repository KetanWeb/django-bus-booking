# BusGo — Frontend Template

Production-grade bus booking template (RedBus-style). Pure HTML5, CSS3, Bootstrap 5 and Vanilla JS.

## Folder structure
```
bus-template/
├── pages/
│   ├── index.html             # Home (hero, search, routes, offers, app banner, footer)
│   ├── listing.html           # Search results with filters & sorting
│   ├── seat-selection.html    # Visual bus deck + boarding/dropping points
│   ├── booking.html           # Passenger details form
│   ├── payment.html           # Payment methods (UPI / Card / NB / Wallet)
│   ├── login.html             # Split-layout auth
│   └── profile.html           # My Bookings + profile sidebar
├── css/
│   └── styles.css             # Design system + all components
├── js/
│   └── script.js              # Nav, filters, seat selection, tabs
└── assets/                    # (drop logos, images here)
```

## Open
Open any file in `pages/` directly in a browser, or serve the `bus-template/` folder.
```
npx serve public/bus-template
```
Start at `pages/index.html`.
