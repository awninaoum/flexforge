FLEXFORGE - how to use and edit

OPEN THE APP
- On your phone: open the Flexforge link from Claude (works in any phone browser).
- On this PC: double-click index.html.
Progress is saved in the browser you use. Use More > Setup and backup > Copy backup
to move your progress to another phone or browser.

ADD EXERCISE PICTURES
- Put the pictures for each exercise in the "images" folder, either:
    one wide picture   <name>.jpg   (start on the LEFT half, end on the RIGHT half)
    or two squares     <name>-start.jpg   and   <name>-end.jpg
- Easiest: give Gemini the master prompt with gemini-exercise-list.txt attached.
- The <name> for each exercise is shown when you tap it in the app ("Picture files"),
  and in the "image" column of library.js. Example: goblet-squat-start.jpg
- More > Exercise library > "List missing pictures" lists every file still missing.
- Until both pictures exist, the app shows a placeholder figure.

EDIT EXERCISES, PROGRAMME, GOALS, MODULES
- Everything lives in library.js (open it with Notepad):
  - EXERCISES_CSV: one exercise per line (name, category, muscles, type, sets/reps/hold, level,
    AM/PM session, equipment, image name). Keep the id the same once you have logs.
  - PHASES and WEEK: the 16-week programme and what each day trains.
  - GOALS: step-by-step progressions (you can also add goals inside the app).
  - MODULES: martial arts modules and their guidelines.
