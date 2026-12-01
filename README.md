# Finance Tracker | Sprint 1

**User story.** As a student, I want to record an expense so I can keep track of what I spend.

Open the whole folder in VS Code. Open index.html in your browser, or use Live Preview in VS Code. The prototype includes three fictional expenses. Choose an expense, check the details against a receipt, choose a category if you want, and record it. The last screen gives you a reference. When you return to My expenses, the expense is marked as Recorded. Records stay in the browser. Use Reset the demo to clear those records.

| Step | File | What the user does |
| --- | --- | --- |
| Find | index.html | Selects an expense from My expenses. |
| Check | item.html | Checks the date, amount, merchant and payment method. |
| Act | confirm.html | Optionally chooses a category and records the expense. |
| Confirm | done.html | Sees the confirmation and reference, then returns to the list. |

## Change log

- Level 1: Adapted the starter through data.js. Added Finance Tracker text and three sample expenses.
- Level 2: Changed the brand colour, added a payment method row and rewrote the help text. On screens at least 768px wide (at the browser's default text size), the layout has a main column and a help column. On narrower screens, the help moves below the main content.
- Level 2: Added a message if the browser cannot save an expense. Reopening confirmation for a saved expense returns the same reference.
- AI assistance: Asked ChatGPT to adapt the starter for recording student expenses. The implementation kept the starter's four-page flow and browser storage because they are enough for this Sprint 1 story.

## Original starter instructions

# My product starter · M40707 Week 3

This folder is a small, working web app: four pages, one stylesheet, two short scripts.
It already works on a phone and on a laptop, with a keyboard and with a screen reader.
Your job in Session 6 is to turn it into **the first working slice of your own product**.

Most MVPs share the same four-step shape. Harbour Health uses it to cancel an appointment;
this template uses it to release a study room. Yours might book, order, report, request or join.

| Step | Page | The user… |
|---|---|---|
| **Find** | `index.html` | finds the thing they want to act on |
| **Check** | `item.html` | checks it is the right one |
| **Act** | `confirm.html` | does the one job your MVP exists for |
| **Confirm** | `done.html` | sees what happened, gets proof, learns what happens next |

## Open it

1. Download and unzip the folder.
2. Double-click `index.html`. It opens in your browser and works offline.
3. To edit, open the whole folder in **VS Code** (File → Open Folder).
   The *Live Preview* extension refreshes the page each time you save.

## Level 1 · Make it yours (everyone, about 25 minutes)

Edit **`data.js` only**.

- [ ] Change `serviceName` to your product's name
- [ ] Rewrite every piece of text in `APP` so it fits **your Sprint 1 user story**
- [ ] Replace the three `ITEMS` with realistic sample data (made up, never real people)
- [ ] Walk through Find → Check → Act → Confirm on your phone

Ask yourself as you write: does every word come from your evidence (persona, journey, canvas)?

## Level 2 · Shape it (most people, about 20 minutes)

Edit the **HTML and CSS**.

- [ ] Change the brand colour in `styles.css` (section 1, `--brand`). Check its contrast is at least 4.5:1 with white
- [ ] Add or remove a row in the summary box on `item.html` (and the field in `data.js`)
- [ ] Change the wide-screen layout in section 5 of `styles.css`, then resize the window to see it switch at 768px
- [ ] Replace the help box text with real help for your users

## Level 3 · Stretch (optional)

- [ ] Add a required field to the confirm form (for example a time or a quantity) with a clear error message
- [ ] Add a filter or search on the Find page
- [ ] Show the chosen reason on `done.html`

## Put it on your phone

You need a link to test with a classmate on their phone at 16:00.

**GitHub Pages (recommended: it also becomes your portfolio link)**
1. Create a new public repository on github.com.
2. *Add file → Upload files*, drag in the contents of this folder, and commit.
3. *Settings → Pages*: Source **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After a minute your site is at `https://<your-username>.github.io/<repository>/`.

Turn that link into a QR code so your tester can open it quickly.

## Ade's accessibility check (before you test with anyone)

Ade is Harbour Health's accessibility adviser, and uses a screen reader. The rule: *if it fails one of these, it isn't done.*

- [ ] **Keyboard only:** unplug the mouse. Can you finish the whole journey with Tab, Enter and Space? Can you always see where you are?
- [ ] **Zoom to 200%:** does anything get cut off or overlap?
- [ ] **Contrast:** every text colour you changed passes 4.5:1 (use a contrast checker)
- [ ] **Targets:** every button and link is easy to hit with a thumb (the kit uses at least 48px)
- [ ] **Labels:** every form control has a visible label
- [ ] **Result announced:** after the action, a screen reader (VoiceOver or TalkBack) reads the result

## Using AI tools

You may use an AI assistant to help you change the code. One rule:
**you must be able to explain every line you keep.** In the Week 3 change log, note what you asked,
what you kept, and what you changed or rejected, and why.

## What to keep for your portfolio

- the live link and two screenshots (phone and laptop)
- your Sprint 1 story, mapped to the pages that deliver it
- your usability test notes and the change you made because of them (change log)
- Ade's checklist, ticked, with anything you could not fix yet

