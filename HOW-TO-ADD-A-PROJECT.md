# How to add a project

1. **Upload the images.** On GitHub go into the `image` folder → **Add file → Upload files** →
   drag your project folder (e.g. `my-project`) from your computer onto the page → **Commit changes**.
2. **Add the write-up.** Go into `_projects` → **Add file → Create new file** → call it the **same name as the folder**
   plus `.md` (e.g. `my-project.md`) → paste in `_TEMPLATE.md`, fill it in → **Commit changes**.

That's it. Every image in the folder shows on the page; the first one is the cover. Wait about a minute and refresh.

**Adding more images later:** upload them into the same folder. Nothing else to do.

---

### Optional extras (only if you want them)

| To… | Add this to the top section of the project file |
|---|---|
| Pick a different cover | `cover: image/my-project/the-one-you-want.jpg` |
| Use a folder with a different name | `folder: image/some-other-folder` |
| Caption an image | `captions:` then on the next line, two spaces and `photo.jpg: Your caption` |
| Set position on the Work page | `order: 1` (1 = first; no order = top) |
| Hide it while you're still writing | `published: false` |

Images show A→Z by file name. If the order matters, name them `01…`, `02…`.

### If something goes wrong

- **Image missing?** Names are case-sensitive online: `Photo.JPG` ≠ `photo.jpg`.
- **Site didn't update?** Probably a typo in the top section. Each line needs a space after the colon, and titles with a colon need "quotes" (`title: "Volkswagen: Poster"`).
  The error shows in the repo's **Actions** tab (red ✗).
- **Hide the "Coming Soon" card:** in `_config.yml` set `show_coming_soon: false`.
