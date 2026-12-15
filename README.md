# import 2026 · PythonPH Wrapped

Python Philippines’ 2026 community recap. The site uses plain HTML, CSS, and JavaScript. There are no dependencies to install or build steps to run.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. Edit `index.html` for recap content, `style.css` for styling, `intro.js` for the terminal intro, and `story.js` for chapter navigation.

## Publish to GitHub Pages

In the repository’s **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. The default project URL is <https://pythonph.github.io/import-2026/>. Keep local asset paths relative so they resolve under `/import-2026/`.

## Licensing

The bundled Barlow Condensed font is licensed under the [SIL Open Font License 1.1](fonts/OFL.txt). That license covers the font only. No project-wide license has been specified for the site code, content, or logos.
