# Coco Dental

A responsive Coco Dental website for patients in Pimple Saudagar, Pune, built with HTML, CSS, and JavaScript.

## Project structure

- `index.html` — homepage, clinic information, treatments, FAQs, location, and appointment request form
- `treatments/` — individual pages for teeth cleaning, whitening, clear aligners, and dental implants
- `styles.css` — shared design and responsive layout
- `script.js` — clinic photo carousel and WhatsApp appointment request
- `assets/` — clinic photography and visual assets

Appointment requests open WhatsApp with the details entered in the form. Patients review and send the message themselves; the site does not store appointment submissions.

## Run locally

Open `index.html` in a browser, or serve the project with a simple local server:

```bash
cd dental-clinic-site
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub push

Initialize git if needed:

```bash
git init
git branch -M main
git add .
git commit -m "Initial commit"
```

Then create a GitHub repository and push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```
