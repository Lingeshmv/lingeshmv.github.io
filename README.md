<div align="center">

<a href="https://lingeshmv.github.io"><img src="preview.jpg" alt="Lingesh's portfolio: an animated avatar waving hello in front of a city sunset" width="100%"></a>

# Hi, I'm Lingesh 👋

**A portfolio that works like a sprint, by a junior project manager and business analyst**

### [Open the live site →](https://lingeshmv.github.io)

</div>

I plan sprints and write user stories, so I wrote this README the way I'd write a ticket.

## 🎫 The ticket

> **As a** recruiter with five minutes and forty tabs open,
> **I want** to see how Lingesh thinks
> **so that** I don't have to guess it from a list of skills.

**Done means**

- [x] My avatar waves and says hi before you read a word
- [x] You can pull a card called "Your project" into my sprint
- [x] You can hand me a vague request and see what I'd do with it
- [x] It works on a phone as well as a laptop
- [x] The movement stops if your device asks for less motion
- [x] Anyone can copy it and make it their own

## 🎮 Try me, right here

Pick something a client might say. The live site has one more.

<details>
<summary><b>"The app needs to be faster."</b></summary>

**I'd ask**
- Which screen feels slow and who noticed it?
- Is it slow for everyone or only on older phones?
- How fast would be fast enough?

**Then I'd write**

> As a returning customer, I want my order list to open quickly so that I can check a delivery on the go.

**We're done when** the list appears within two seconds on a 4G connection.

</details>

<details>
<summary><b>"Can we add one small thing?"</b></summary>

**I'd ask**
- What happens if it waits until the next sprint?
- What would you move out to make room?
- Does it change anything already tested?

**Then I'd write**

> As a customer, I want to add a delivery note at checkout so that the driver knows where to leave my parcel.

**We're done when** the driver sees the note on the delivery screen.

</details>

## 🗺️ How a vague idea gets finished

```mermaid
flowchart LR
    A["💬 We need a thing"] --> B["❓ Ask questions early"]
    B --> C["📝 Write the user story"]
    C --> D["🏃 Plan the sprint"]
    D --> E["🧪 Test with users"]
    E --> F["✅ Done"]
    E -. "not quite" .-> B
```

## 📋 The board

| To do | In progress | Done |
| --- | --- | --- |
| Your project | Learning and growing | MSc Business Analytics |
| | | BA and PM at Applogiq |
| | | BA and PM internship at Meterbolic |
| | | This website |

**Want to move that first card?** I'm looking for a junior project manager, project coordinator, PMO or business analyst role anywhere in the UK.

[Message me on LinkedIn](https://www.linkedin.com/in/lingeshmv/) or write to lingeshmanivasakam@gmail.com

---

# Build your own

It's plain HTML, CSS and JavaScript with a small folder of pictures. There's nothing to install and no build step.

## See it on your computer

Download the files and double-click `index.html`. Keep all the files together in one folder. You need to be online for the font and the 3D objects to load.

## How to edit it

Open the folder in a code editor such as [VS Code](https://code.visualstudio.com). Change something, save and refresh the page in your browser.

| To change | Open | Look for |
| --- | --- | --- |
| Colours | `style.css` | The COLOURS list at the top |
| Name, role, email and About me | `index.html` | The comments in capitals, such as `ABOUT ME` |
| What I do, Try me, projects, experience and education | `content.js` | Each list has a note above it |
| Project list under My work | [projects repository](https://github.com/Lingeshmv/projects) | `projects.json`. Add a project there and it shows on this site |
| Project pages | `projects` folder | The comments in capitals and `THE NUMBERS` |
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

I built it with help from Claude, an AI assistant. I decided what it should say and do, gave feedback on each version and checked the content against my own experience.

## Project rescue: the real ones

I looked at the UK government's 189 major projects to see which are in trouble and why.

- [Read the project](https://lingeshmv.github.io/projects/real-project-rescue.html)
- [Excel file](projects/real-project-rescue.xlsx) with the 34 red projects, the reasons, my 30-day rescue plan, the totals and the date errors I found
- [Official data](https://www.gov.uk/government/publications/nista-major-projects-annual-report-2025-26) from gov.uk, used under the Open Government Licence v3.0
