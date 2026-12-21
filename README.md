# My portfolio

![The opening screen of the portfolio](preview.jpg)

This is my personal portfolio as a junior project manager and business analyst. It's plain HTML, CSS and JavaScript with a small folder of pictures. There's nothing to install and no build step.

I wanted it to show how I work instead of only listing my skills, so two parts are interactive and my avatar waves hello:

- **The sprint board.** Visitors can pull a card called "Your project" into my sprint.
- **Try me.** Pick a vague request and see the questions I'd ask, the user story I'd write and how we'd know it's done.

I built it with help from Claude, an AI assistant. I decided what it should say and do, gave feedback on each version and checked the content against my own experience.

## See it on your computer

Download the files and double-click `index.html`. Keep all the files together in one folder. You need to be online for the font and the 3D objects to load.

## How to edit it

Open the folder in a code editor such as [VS Code](https://code.visualstudio.com). Change something, save and refresh the page in your browser.

| To change | Open | Look for |
| --- | --- | --- |
| Colours | `style.css` | The COLOURS list at the top |
| Name, role, email and About me | `index.html` | The comments in capitals, such as `ABOUT ME` |
| What I do, Try me, projects, experience and education | `content.js` | Each list has a note above it |
| Cards on the laptop | `index.html` | `SPRINT BOARD` |
| Avatar | `avatar` folder | See below |
| How things move | `style.css` and `effects.js` | The notes above each part |

To edit it on GitHub instead, open a file, click the pencil, make your change and click **Commit changes**. The live site updates in a minute or two.

To use your own picture, swap the whole `<svg class="me">` block in `index.html` for `<img class="me" src="your-picture.jpg" alt="">`. A wide picture with you on the right side works best.

## Make your own version

Fork this repository, then follow the table above.

Please replace my name, avatar, work history and contact details with your own before you publish.

## Put it online for free

1. In your repository, open **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick the `main` branch and the `/ (root)` folder, then save.
4. GitHub shows your web address on the same page after a few minutes.

## What it's made with

- HTML, CSS and plain JavaScript
- [three.js](https://threejs.org) for the 3D objects
- [Archivo](https://fonts.google.com/specimen/Archivo) from Google Fonts
- An AI image generator for the avatar, cut into layers and animated with CSS

## Say hello

I'm looking for a junior project manager, project coordinator, PMO or business analyst role anywhere in the UK.

[LinkedIn](https://www.linkedin.com/in/lingeshmv/) or lingeshmanivasakam@gmail.com
