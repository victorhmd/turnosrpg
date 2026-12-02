---
name: save-documents-to-docs
description: Save newly created project documents inside the repository docs folder.
---

# Save documents to docs

Save every newly created document under `docs/` at the repository root.

- Apply this rule to Markdown, text, Word, PDF, presentation, spreadsheet, diagram, specification, report, guide, and similar documentation artifacts.
- Preserve any subfolder or filename explicitly requested by the user, placing it below `docs/`.
- When the user gives only a filename, use `docs/<filename>`.
- When no filename is provided, choose a clear descriptive filename inside `docs/`.
- Create `docs/` and any required subfolders when they do not exist.
- Keep supporting assets used exclusively by a document beside it or in a suitable subfolder under `docs/`.
- When editing an existing document, preserve its current location unless the user asks to move it.
- Follow an explicitly requested destination when it conflicts with this default.

Source code, application assets, configuration, tests, and temporary files are outside this rule.
