# Recipe Scaler

This page scales a four-serving recipe to a different number of servings. It keeps the ingredient list from the Module 13 Coding Lesson.

## Starter note

The first commit preserves the lesson's single-file Recipe Scaler. The assignment page asks for an Expense Tracker, so this is a lesson-based alternative, not a confirmed replacement for that assignment. I cannot confirm which starter the instructor intends students to use.

## Run it

Open a terminal in this folder and run `python -m http.server 8000` (or `py -m http.server 8000`). Visit http://localhost:8000 in a browser. Serve the page over HTTP because it uses JavaScript modules; do not double-click index.html. VS Code Live Server also works.

There are no external packages to install. With Node.js 18 or newer installed, run `npm test` or `node --test` for the calculation tests.

## Files

- `index.html`: the lesson's page layout and styles, with a module script tag.
- `src/calc.js`: scales amounts from the base of four servings and validates numbers.
- `src/formatting.js`: formats amounts and ingredient lines.
- `src/recipes.js`: stores the base recipe. It uses a default export because it provides one recipe.
- `src/render.js`: displays the scaled ingredients using textContent.
- `src/main.js`: connects the button and catches validation errors.
- `test/recipe.test.js`: tests scaling, formatting, validation, and module boundaries.

## Validation and Git history

The `feature/validation` branch adds checks for invalid serving counts and shows errors with the err class. The branch was merged into main with a merge commit. Run `git log --oneline --graph --all` to see the work.

## Quick check

At four servings, the page should show 2 cups flour, 0.75 cups sugar, 0.50 cups butter, and 3 eggs. At eight servings, it should show 4 cups flour, 1.50 cups sugar, 1 cups butter, and 6 eggs. Try zero or a blank value; a red message should appear. Enter four again to return to the normal output. The simple unit wording is kept from the lesson.

## Repository

https://github.com/jamalalfred74/it2440-recipe-scaler
