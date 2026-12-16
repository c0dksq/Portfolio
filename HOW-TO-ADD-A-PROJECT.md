# How to add a project (about 5 minutes)

Every project is **one text file** in the `_projects/` folder. The project page, the card on the Work page and the one-page view are all made from that file automatically.

## On GitHub (in your browser)

1. **Upload your images.** Go into the `image/` folder → **Add file → Upload files**.
   To keep things tidy, make a new folder by typing it in front of the file name when you upload,
   e.g. upload into `image/my-project/`.
2. **Make the project file.** Open `_projects/_TEMPLATE.md`, click the **copy** button (or open it raw and copy everything).
   Go back to `_projects/` → **Add file → Create new file** → name it e.g. `my-project.md` → paste.
3. **Fill it in.** Change the bits at the top (title, year, cover image, summary, details, gallery),
   then write your write-up underneath the second `---` line. Just type: leave an empty line between paragraphs.
4. **Commit changes.** Wait about a minute, then refresh the site. Done.

The file name becomes the web address: `my-project.md` → `portfolio.c0ddesign.co.uk/my-project.html`.

> **Keep images small so the site stays fast:** export as **JPG**, about **2000 pixels** on the longest side
> (Photoshop: *File → Export → Export As*, JPG, quality around 80). Aim for under 1 MB each.
> Only use PNG if the image has a see-through background.

## Editing a project

Open its file in `_projects/`, click the ✏️ pencil, change the text and commit.

| To… | Do this |
|---|---|
| Add an image to an existing project | Upload it, then add a line `  - image/folder/name.jpg` under `gallery:` |
| Put a caption under an image | Add ` \| ` and the caption to the end of the image line: `  - image/folder/name.jpg \| Your caption` |
| Add a YouTube video | Paste the YouTube link as a gallery line: `  - https://youtu.be/abc123` (add ` \| caption` if you like). Shorts links work too |
| Caption an image when you used `gallery_folder:` | Add `captions:` and under it lines like `  - file-name.jpg \| Your caption` (just the file name, not the folder) |
| Show every image in a folder without listing them | `gallery_folder: image/my-project` (sorted A→Z, so name files `01-…`, `02-…`) |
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
  - gallery lines start with two spaces, a dash and a space: `  - image/...`.
  GitHub shows the error under the repo's **Actions** tab (red ✗).

## Writing tips for uni interviews

Interviewers want to see **how you think**, not just the final piece. The template's headings help with that:
**The brief → Research → Development → Outcome → Reflection.**
Show your sketches, rejected ideas and mockups in the gallery, and add a caption saying *why* you changed direction.
