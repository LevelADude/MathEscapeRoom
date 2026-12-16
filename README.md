# Math Escape Room

A browser-based 2D math escape-room game created as a P-Seminar project at
Hans-Sachs-Gymnasium in Nuremberg. The game is aimed at year 9 students and
features puzzles focused on quadratic functions.

The game was originally developed jointly by LevelADude and Hackante, with
other P-Seminar teammates contributing. During that collaboration, the team
agreed to host the project in Hackante's repository:
<https://github.com/Hackante/escape-room>. This is LevelADude's separate
repository and continuation of that project, intended for maintenance and
improvements after the original project wound down.

## Play online

**[Play Math Escape Room on GitHub Pages](https://leveladude.github.io/MathEscapeRoom/)**

The Unity WebGL game is a large download (about 58 MB) and is loaded only after selecting
**Load game** on the page. A stable connection and a device with enough
available memory are recommended. The 83 MB full trailer is also optional and
starts downloading only when its button is selected.

## Run locally

Serve this directory over HTTP; opening `index.html` directly with a `file://`
URL may prevent the browser from loading the WebAssembly game files.

For example, with Python installed:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. The game and its supporting assets must stay
in their existing relative paths, including `Build/` and `StreamingAssets/`.

## Project contents

- `index.html`, `style.css`, and `script.js` make up the website.
- `Build/` contains the exported Unity WebGL loader, framework, WebAssembly,
  and game data.
- `StreamingAssets/`, `Images/`, `Video/`, `Fonts/`, and `TemplateData/`
  contain assets used by the game and site.
- `ProjectVersion.txt` records the Unity editor version used for the export
  (Unity 2022.3.5f1); `dependencies.txt` lists its Unity packages.

The Unity source project is not included in this repository, so rebuilding or
upgrading the exported game requires the original Unity project. When hosting
the site, configure the server to serve `.wasm` files with the
`application/wasm` MIME type.

## Credits

The game's external asset credits and license references are listed in the
**Credits** section of the website.
