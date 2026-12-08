# Bug Report Form UI Upgrade

A responsive HTML/CSS/JavaScript reconstruction of the supplied 13-second video.

## Video contents recreated

### Basic Bug Report
- Heading: Report a Bug
- Helper text: Tell us what went wrong.
- Bug Title text input
- Description textarea
- Bug Type dropdown (UI Issue, Functionality, Performance, Other)
- Priority dropdown (Low, Medium, High)
- Browser / Device field
- Blue Submit Bug button and success message

### Premium Bug Report
- Bug icon and Report a Bug heading
- Bug Title input with leading icon
- Description textarea with character counter
- Bug Type pill buttons: UI, Function, Performance, Other
- Priority buttons: Low, Medium, High
- Browser / Device input
- Screenshot image upload with local preview and remove action
- Purple gradient Submit Bug button with loading and success states

### Code panels
- HTML structure
- CSS input-box, type-button and gradient submit styles
- JavaScript loading / success flow

## Interactions
- Required-field validation for title and description.
- Basic form displays a success message after submission.
- Premium bug type and priority selection.
- Live description character count.
- Screenshot image upload, preview and remove.
- Premium submit button shows a loading state for 1.2 seconds, then confirms submission.
- Responsive mobile and desktop layout.

## Run locally
No packages or build process required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
bug-report-form-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity and limitations
The video visibly shows the title, both forms, field labels, category/priority options, screenshot upload, HTML/CSS snippets and JavaScript loading/success sequence. The implementation follows those visible elements and behavior. The source panels are small, so this is a complete working reconstruction, not a byte-for-byte extraction of every original line. Submitting currently demonstrates local client-side success only; it does not send bug reports to a server or persist them in a database. The screenshot is previewed locally and is not uploaded to a remote service.
