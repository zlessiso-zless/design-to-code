# Design-to-Code Auto-Versioning Rules

This repository (`https://github.com/zlessiso-zless/design-to-code`) stores versioned code implementations of designs instructed by the user (from Figma links, screenshots, or design briefs).

Whenever the user asks to code a new design or iterate on an existing design:

1. **Choose a kebab-case `<design-slug>`**
   - For a new design, derive a concise kebab-case slug (e.g., `pricing-page`, `checkout-modal`).
   - For an iteration on an existing design, reuse its existing `<design-slug>` under `designs/<design-slug>/`.

2. **Place code under `designs/<design-slug>/`**
   - Write all implementation files inside `designs/<design-slug>/`.
   - Include a `designs/<design-slug>/README.md` with the Figma link (if provided) and how to preview/run it.

3. **Maintain metadata and index**
   - Create or update `designs/<design-slug>/design.json`:
     ```json
     {
       "name": "Human Readable Name",
       "slug": "design-slug",
       "figmaUrl": "https://www.figma.com/design/...",
       "fileKey": "...",
       "nodeId": "...",
       "stack": "HTML/CSS/JS",
       "currentVersion": 1,
       "versions": [
         {
           "version": 1,
           "tag": "design-slug/v1",
           "date": "YYYY-MM-DD",
           "summary": "Initial implementation"
         }
       ]
     }
     ```
   - Update root `catalog.json` and the **Designs Index** table in root `README.md` so they reflect the latest version.

4. **Commit, tag, and push every version**
   - Determine the next version number `N` (`1` for a new design, or `currentVersion + 1` for updates).
   - Stage changes inside `design-to-code`, commit with:
     `feat(<design-slug>): v<N> - <concise summary>`
   - Create an annotated tag:
     `git tag -a "<design-slug>/v<N>" -m "<concise summary>"`
   - Push both the branch and tags to `origin`:
     `git push origin main --tags`

5. **Report back clearly**
   - Share the local path, version tag (`<design-slug>/v<N>`), commit SHA, and GitHub link to the folder/tag.
