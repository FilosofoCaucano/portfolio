[![A low-poly valley with a village, a chiva bus and a truck](assets/og.jpg)](https://main.dvp96gnnlun1.amplifyapp.com)

# Portfolio

My personal site, in English, Spanish and Portuguese: **[open it](https://main.dvp96gnnlun1.amplifyapp.com)**.

The home page is a map. A road leaves a village of Valle del Cauca and joins nine projects, each with a model that shows what it does. By night the windows light up. Every project has its own page, and there you can turn the model.

> **En español:** mi sitio personal, en inglés, español y portugués. El inicio es un mapa: una carretera sale de un pueblo del Valle del Cauca y une nueve proyectos, cada uno con su maqueta. Todos los textos están en `build/content.py`, en los tres idiomas.
>
> **Em português:** meu site pessoal, em inglês, espanhol e português. O início é um mapa: uma estrada sai de um povoado do Valle del Cauca e une nove projetos, cada um com a sua maquete.

## How it's made

- **Everything is drawn with code.** The valley and the models are lists of flat triangles written in JavaScript (`world/`) and shown with [Three.js](https://threejs.org). There are no 3D model files.
- **Pictures first.** The pages load with still images made from the same models. The live 3D arrives later, and doesn't load with reduced motion or data saver on.
- **Plain HTML and CSS.** No framework and no requests to other sites. The home page works without JavaScript.

## Change something

You need Python 3.10 or later.

| To change | Edit | Then run |
|---|---|---|
| Texts and projects | `build/content.py` | `python build/build.py` |
| The CV | `build/cv.py` | `python build/cv.py` * |
| The valley or a model | `world/` | `bun build world/live.js --minify --outfile assets/world.js` and `python build/draw.py` * |
| Colours and layout | `assets/style.css` | |

\* Needs [Playwright](https://playwright.dev/python/): `pip install playwright` and `playwright install chromium`.

To see it on your computer, run `python -m http.server` in this folder and open <http://localhost:8000>.

## Tests

```bash
python build/check.py
```

It checks that the pages are up to date, that every text has the three languages, that links and pictures exist, and that text has enough contrast on every colour. GitHub Actions runs it on every change.

## Deploy

AWS Amplify Hosting publishes the `main` branch. `amplify.yml` lists the files that go online.

## Credits

[Three.js](world/vendor/LICENSE) (MIT). [Rubik](assets/fonts/LICENSE-rubik.txt) and [Atkinson Hyperlegible Next](assets/fonts/LICENSE-atkinson-hyperlegible-next.txt) (SIL Open Font License 1.1). The code is under the [MIT license](LICENSE).
