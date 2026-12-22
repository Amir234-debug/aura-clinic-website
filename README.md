# Aura Dental & Aesthetic Studio

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-181717?logo=github&logoColor=white)

A responsive clinic portfolio built with browser-native HTML, CSS and JavaScript. Visitors can compare treatment prices, find a specialist and prepare an appointment request in one page.

[Live demo](https://amir234-debug.github.io/aura-clinic-website/)

![Studio homepage](assets/preview.jpg)

## Features

- Eight treatments across four specialties with PKR and estimated USD prices
- Treatment-specific doctor selection, weekday schedules and future slots in Pakistan time
- Client-side validation, editable appointment summary, random reference and prefilled WhatsApp link
- Keyboard-friendly navigation, native FAQ disclosures and modal dialog, reduced-motion support
- Responsive clinic gallery, local fonts, lazy-loaded photography and gradient fallbacks

## Run locally

Open `index.html` directly or run `python -m http.server 8000` in the project directory and visit [localhost](http://localhost:8000/). No installation, build or API key is required.

## Customize

1. Edit `SITE_CONFIG` at the top of `app.js`. The first word of the brand is displayed as the wordmark. Use an international WhatsApp number and replace the sample address and email.
2. Set hours in 24-hour time, Sunday first. Use `null` for closed days. Doctor weekdays use 0 for Sunday through 6 for Saturday. Category numbers refer to the categories array. Keep visits within the one-hour slot length.
3. Update treatment rows, specialists and testimonials. Set `pkrPerDollar` manually. The USD display rounds to whole dollars.
4. Update the static title and social preview tags in `index.html` for link crawlers. Check the city, statistics, fees, FAQ, clinic standards and hours against the actual practice. Replace stock portraits and sample reviews with approved materials before accepting patient inquiries. Remove the portfolio disclaimer only after verification.
5. Adjust colors and typography in `styles.css`. Replace photos in `assets/` using the matching image numbers.

## Booking and privacy

The site generates a reference in the browser. It keeps no appointment database and cannot check conflicts or reserve times. Clicking the WhatsApp link passes the displayed details to WhatsApp via the URL, which may appear in browser history. The visitor must send the message and staff must confirm availability. Avoid medical information in the form. Review the clinic's privacy and messaging requirements before launch.

## Publish on GitHub Pages

Push the root files and `assets/` to the main branch. Under **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. Update the demo link and Open Graph URLs if the account, repository or domain changes.

Check the published page at mobile and desktop widths. Test category and currency changes, closed dates, a valid request, and the WhatsApp recipient using fictitious details.

## Credits

**Amir Ejaz** · [GitHub](https://github.com/Amir234-debug) · [+923312952118](https://wa.me/923312952118)

Code under the [MIT License](LICENSE). [Unsplash photography](assets/credits.txt) is subject to the [Unsplash License](https://unsplash.com/license). Fonts are distributed under the SIL Open Font License for [DM Serif Display](assets/DM-OFL.txt) and [Plus Jakarta Sans](assets/Jakarta-OFL.txt).
