# Flexforge

A phone-first workout web app: a 16-week flexibility and strength plan with AM/PM sessions, a guided player with voice cues, adaptive difficulty, goals, quick routines, split photos and progress charts. Progress is saved in the browser on your device (localStorage, photos in IndexedDB).

## Run it
Open `index.html` in a browser, or serve the folder (for example `python -m http.server`) and open it on your phone.

## Files
- `index.html`: styles and page shell
- `app.js`: app logic
- `library.js`: the one editable data file (exercises, phases, weekly templates, goals, routines, warm-up/cool-down, martial arts modules, equipment)
- `prompts.js`: pose descriptions used for spoken how-to and Gemini prompts
- `images/`: exercise pictures, either `<id>-start.jpg` + `<id>-end.jpg`, or one wide `<id>.jpg` (left half = start, right half = end)
- `gemini/`: picture prompts and the exercise list for Gemini, in priority order
- `tools/`: scripts that build the exercise list (`gen.py`), regenerate prompts (`prompts_gen.py`) and take headless screenshots (`shot.mjs`)

Exercise ids must not be renamed once you have logs, because logs refer to them.
