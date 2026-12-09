# Nusrat Jahan Ankhi: Portfolio

Single-page portfolio built with Laravel + Inertia + React + Tailwind (+ `motion` for animation).
No database. All content lives in one file: **`config/portfolio.php`**.

Live site: https://nusrat-portfolio-9hpc.onrender.com

## How to update the live site

1. Edit what you want to change (see "What to edit" below).
2. Check it locally (optional): `npm run build` then `php artisan serve`, open http://127.0.0.1:8000
3. Publish:
   ```bash
   git add -A
   git commit -m "Update portfolio"
   git push
   ```
4. Render rebuilds automatically after the push (about 5-10 minutes).
   If nothing starts, open Render -> **nusrat-portfolio** -> **Manual Deploy** -> **Deploy latest commit**.
5. Render's free plan sleeps after 15 minutes without visitors; the first visit afterwards takes 30-50 seconds.

## What to edit

| Change | File |
|---|---|
| Name, role, company, tagline, email, social links | `config/portfolio.php` |
| About text and the 4 numbers (CGPA, papers...) | `config/portfolio.php` (`about`, `stats`) |
| Experience, skills, projects, research, education | `config/portfolio.php` |
| Typewriter lines under the name | `config/portfolio.php` (`roles`) |
| Profile photo | put the file in `public/images/`, then set `'photo' => '/images/your-photo.jpg'` |
| CV download button | put the PDF at `public/cv/Nusrat-Jahan-Ankhi-CV.pdf` (the button appears automatically) |
| Certificate link | add `'url' => 'https://...'` to the item in `certifications` |
| Colours, fonts | `resources/css/app.css` (variables at the top) |
| Look of a section | `resources/js/Components/*.jsx` |

Do not put your phone number or home address in `config/portfolio.php` or in a public CV; this repo is public.

## Run locally

```bash
composer install
npm install
cp .env.example .env && php artisan key:generate
npm run dev        # in one terminal
php artisan serve  # in another
php artisan test
```

## Deploy notes

`Dockerfile` builds the assets, installs PHP dependencies and runs `php artisan serve` on Render's `PORT`.
`render.yaml` is the Render Blueprint (free plan, health check `/up`).
