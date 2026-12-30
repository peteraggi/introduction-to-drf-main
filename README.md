# APIs With Django

A hands-on, step-by-step guide to building REST APIs with Django and the Django REST Framework (DRF). It starts from an empty folder and ends with a working product API that has authentication, pagination, filtering and throttling.

📖 **Read the guide:** https://<your-username>.github.io/<repo>/ *(replace with your GitHub Pages address once published)*

## What you will learn

1. **Introduction**: what DRF is and what it gives you (serializers, views, auth, the browsable API)
2. **Setting up a project**: virtual environments, Django, DRF and `requirements.txt`
3. **Your first API endpoint**: a function-based view that returns JSON
4. **Building a CRUD API**: create, read, update and delete for a product model
5. **Class-based views**: generic views and viewsets that remove repeated code
6. **Pagination, filtering and throttling**: control how much data clients get and how often
7. **Authentication**: token and JWT auth, refresh tokens and blacklisting
8. **API integration**: connecting the API to a client

## Run the guide locally

You need Python 3.13.

```powershell
python -m venv env
env\Scripts\activate
pip install -r requirements.txt
mkdocs serve -a localhost:8003 --livereload
```

Then open http://localhost:8003 in your browser. Edits to files in `docs/` reload automatically.

## Project structure

```
.
├── docs/                 # The guide, written in Markdown
│   ├── chapter2.md ...   # One file per chapter
│   ├── imgs/             # Screenshots used in the chapters
│   └── assets/           # Logo, favicon, styles and scripts for the site
├── overrides/            # Theme overrides (header and footer)
├── create_dummy_data.py  # Seed script that adds sample products
├── mkdocs.yml            # Site configuration and navigation
└── requirements.txt      # Python dependencies
```

## Publish to GitHub Pages

```powershell
mkdocs gh-deploy --force
```

This builds the site and pushes it to the `gh-pages` branch. Then enable Pages under **Settings → Pages** and select the `gh-pages` branch.

## Contributing

Found a typo, a broken example or something unclear? Open an issue or send a pull request. Small fixes are very welcome.

If this guide helped you, please ⭐ **star the repository** so others can find it.

## Author

Written and mastered with passion by **Aggi Peter**

- Portfolio: https://aggipeter.kanlyte.com
- Email: aggipeter25@gmail.com
