# Design to Code

Versioned archive of UI designs coded from Figma instructions.

Every design built from a Figma link or prompt is stored in its own folder under `designs/<design-slug>/`, tracked in `catalog.json`, committed to `main`, and tagged as `<design-slug>/v<N>` so every iteration is preserved and easy to revisit or roll back.

## Repository Structure

```text
design-to-code/
├── README.md              # Overview and index of all coded designs
├── AGENTS.md              # Agent workflow rules for auto-versioning builds
├── catalog.json           # Machine-readable registry of designs and versions
└── designs/
    └── <design-slug>/
        ├── README.md      # How to run/preview + Figma source link
        ├── design.json    # Design metadata and version history
        └── ...            # Implementation files (HTML/CSS/JS, React, etc.)
```

## Versioning Convention

- **Commits:** `feat(<design-slug>): v<N> - <short summary>` (or `fix(<design-slug>): v<N> - <short summary>`)
- **Tags:** `<design-slug>/v1`, `<design-slug>/v2`, ...
- **Inspecting past versions:**
  ```bash
  git tag -l "<design-slug>/*"
  git checkout <design-slug>/v1
  ```

## Designs Index

| Design | Folder | Latest Version | Stack | Figma Source |
| :--- | :--- | :--- | :--- | :--- |
| Raily — Indian Railways Live Tracker & Booking | [`designs/raily-indian-trains`](designs/raily-indian-trains) | `raily-indian-trains/v2` | HTML/CSS/JS | [Figma v2](https://www.figma.com/design/arpHdDAa2YJwejqLYPLbEL/Untitled?node-id=1016-120) |
