# BENARIX AI — Personal Intelligence System

**Tagline:** Think beyond limits..

A local-first personal assistant and productivity workspace built with HTML5, CSS3 and vanilla JavaScript (ES modules). It includes a conversational command assistant, personal profile and explicit memories, habits, tasks, notes/journal, focus timer, calculator command, terminal-style application shell, analytics, voice features where browser-supported, optional generated sound effects, themes and JSON backup/import.

## Run the application

1. Extract `BENARIX-AI.zip`.
2. Open the extracted `BENARIX-AI` folder in Visual Studio Code.
3. If you have Live Server installed, right-click `index.html` and choose **Open with Live Server**.
4. Keep the project folder together; do not move individual files out of their folders.
5. The browser opens the application. On first launch you can enter a preferred name.

Because the JavaScript uses ES modules, use Live Server or another local HTTP server. Opening `index.html` directly with `file://` may block module imports in some browsers.

## Offline use

The interface, command engine, profile, memory, tasks, habits, notes, focus timer, analytics and sound synthesis work locally without an external API. After the first successful load, the application does not need an internet connection for its core features. Browser speech recognition may require a supported browser and may use browser/vendor services; it is optional and not guaranteed offline. Speech synthesis depends on voices installed in the browser/operating system.

## Included features

- Dashboard with clock, productivity score, task/habit summaries, focus minutes and activity.
- Conversational assistant with deterministic local command recognition and saved chat.
- Explicit personal memory and editable profile.
- Task manager with priority, due dates, search, filters, edit and delete.
- Habit tracker with daily check-ins, streaks and weekly summaries.
- Notes and journal with autosave, search, categories and pinning.
- Pomodoro focus timer with custom durations and saved completed sessions.
- Terminal-style allowlisted application commands (not an operating-system shell).
- Local analytics for tasks, habits and focus sessions.
- Optional speech input/output, where browser support exists.
- Web Audio generated interface tones, optional ambient tone, master toggle and volume.
- Three themes, fullscreen, keyboard shortcuts, notification panel.
- JSON export, validated import and reset confirmation.

## Assistant examples

Try these in the assistant:
- `help`
- `What time is it?`
- `Show my tasks`
- `Open my notes`
- `Start focus mode`
- `What do you remember about me?`
- `Remember that I enjoy programming` (asks for confirmation before saving)
- `Add a task to revise JavaScript`
- `How productive was I today?`
- `calculate 24 * 7`

## Terminal commands

`help`, `about`, `profile`, `time`, `date`, `status`, `dashboard`, `habits`, `tasks`, `notes`, `memory`, `analytics`, `focus`, `calculator`, `briefing`, `history`, `clear`, `theme cyan`, `theme gold`, `theme green`, `sound on`, `sound off`, `export`, `logout`.

This terminal is deliberately limited to an allowlist of application commands. It cannot run Windows, Linux, PowerShell, shell or arbitrary JavaScript commands.

## Privacy and storage

- Data is stored in this browser's `localStorage` on this device.
- No account, remote database or external AI API is used.
- User-entered text is rendered as text, not interpreted as HTML.
- The terminal does not execute arbitrary commands or user-provided JavaScript.
- Local browser storage is **not encrypted by default**. Do not store passwords, banking details or sensitive secrets. Export JSON backups regularly.
- Clearing browser data or using a different browser/profile may make local records unavailable.

## Compatibility notes

- Use a current desktop or mobile browser.
- Voice input depends on `SpeechRecognition` / `webkitSpeechRecognition`; browsers without it can use the text interface.
- Voice output depends on the browser's Speech Synthesis API.
- Fullscreen is subject to browser permissions and platform support.
- Some browsers restrict speech recognition or audio features in offline mode.

## Testing report

The project was inspected for:
- HTML structure and referenced CSS/JS paths.
- ES module separation and import paths.
- Use of browser-native APIs with fallbacks for optional audio/voice.
- Local persistence and backup import/export structure.
- Safe text rendering for user-entered content.
- Allowlisted terminal commands and no arbitrary terminal execution.
- Responsive layout rules for desktop, tablet and mobile.

**Honest limitation:** this package was code-inspected, but it has not been run through a real browser automation suite in this environment. Please perform the quick manual checks below on your device before relying on it for important records.

### Quick manual acceptance checks
1. Open with Live Server; wait for the startup screen to finish.
2. Enter a preferred name; confirm the dashboard greeting updates.
3. Add a task, refresh the page, and confirm it remains.
4. Add a habit and check it in; confirm the weekly count updates.
5. Create a note, type, wait for autosave, then switch views and return.
6. Save a memory and search for it.
7. Run `help` in the terminal and try `theme gold`.
8. Start and pause a focus timer; complete a short custom session to test recording.
9. Export a JSON backup, then test importing it.
10. Resize the browser to mobile width and check the navigation menu.

## Project structure

```text
BENARIX-AI/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── assistant.js
│   ├── commands.js
│   ├── memory.js
│   ├── habits.js
│   ├── tasks.js
│   ├── notes.js
│   ├── voice.js
│   ├── sounds.js
│   ├── analytics.js
│   ├── terminal.js
│   ├── storage.js
│   └── utilities.js
└── assets/
    ├── README.txt
    ├── icons/
    │   └── benarix-mark.svg
    └── sounds/
```
