# How to add a project (about 5 minutes)

Every project is **one text file** in the `_projects/` folder. The project page, the card on the Work page and the one-page view are all made from that file automatically.

## Before you start (on your computer)

Put all the project's images into **one folder** on your computer, named like the project, e.g. `my-project`.

- Name the main image **`cover.jpg`** (or `cover.png`). That's the big top image and the Work page card.
- Want a set order? Start the names with numbers: `01-research.jpg`, `02-sketch.jpg`, `03-final.jpg`.
  Otherwise they show A→Z.
- Export as **JPG around 2000px wide**. Huge PNGs make the site slow, and GitHub won't take files over 25 MB.

## On GitHub (in your browser)

1. **Upload the whole folder in one go.** On GitHub, click into the `image` folder → **Add file → Upload files** →
   **drag the whole folder** from your computer onto the page (drag the folder itself, not the files inside it).
   GitHub keeps the folder, so you get `image/my-project/…`. Click **Commit changes**.
2. **Make the project file.** Open `_projects/_TEMPLATE.md` and copy everything.
   Go back to `_projects/` → **Add file → Create new file** → name it e.g. `my-project.md` → paste.
3. **Fill it in.** Change the title, category, year and summary, and set `folder: image/my-project`.
   **You don't type any image names.** Every image in the folder appears automatically.
   Then write underneath the second `---` line. Just type, with an empty line between paragraphs.
4. **Commit changes.** Wait about a minute, then refresh the site. Done.

The file name becomes the web address: `my-project.md` → `portfolio.c0ddesign.co.uk/my-project.html`.

## Editing a project

Open its file in `_projects/`, click the ✏️ pencil, change the text and commit.

| To… | Do this |
|---|---|
| Add an image to an existing project | Upload it into that project's folder. That's it |
| Remove an image | Delete it from the folder (open it on GitHub → ⋯ → Delete file) |
| Change the cover | Rename the image you want to `cover.jpg`, or add `cover: image/folder/name.jpg` |
| Put a caption under an image | Under `captions:`, add a line with two spaces, then `name.jpg: Your caption` (if the caption has a colon in it, wrap it in "quotes") |
| Change the order of images | Rename them with numbers at the start: `01-…`, `02-…` |
| Change the order on the Work page | Change `order:` (1 = first). No `order:` = goes to the top |
| Hide a project while you're still writing it | Add `published: false` |
| Add a heading in the write-up | Start a line with `### ` e.g. `### Development` |
| Bold / italic | `**bold**`, `*italic*` |
| Put an image in the middle of the text | `![what it shows](image/folder/name.jpg)` |
| Turn off the "Coming Soon" card | In `_config.yml` set `show_coming_soon: false` |

## Things that break it (and how to fix)

- **Image doesn't show?** File names are case-sensitive online: `Photo.JPG` ≠ `photo.jpg`. Copy the name exactly.
- **Whole site didn't update?** Probably a typo in the top section. Check:
  - every line is `name: value` with a space after the colon;
  - if a title has a colon in it, wrap it in quotes: `title: "Volkswagen: Poster"`;
  - lines under `details:` and `captions:` start with two spaces.
  GitHub shows the error under the repo's **Actions** tab (red ✗).

## Writing tips for uni interviews

Interviewers want to see **how you think**, not just the final piece. The template's headings help with that:
**The brief → Research → Development → Outcome → Reflection.**
Show your sketches, rejected ideas and mockups in the gallery, and add a caption saying *why* you changed direction.
