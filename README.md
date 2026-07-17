# D&D Character Forge

A web app for creating and managing **Dungeons & Dragons 5th Edition** character sheets. Capture identity, ability scores, combat stats, appearance, and personality, then save your draft locally or export it as a PDF.

Inspired by core PHB options documented on resources such as [dnd5e.wikidot.com](https://dnd5e.wikidot.com/).

## Features

- **Landing page** with brand identity and a call to action to start designing a character
- **Spanish / English** language toggle (persisted in `localStorage`)
- **Character creation form** with D&D 5e fields:
  - Name (free text)
  - Race and subrace
  - Class and subclass (subclass options depend on the selected class)
  - Level, background, alignment, and experience points
  - Ability scores (STR, DEX, CON, INT, WIS, CHA) with automatic modifiers
  - Combat stats (hit points, armor class, speed, initiative)
  - Appearance and personality (traits, ideals, bonds, flaws)
- **Save draft** to the browser’s `localStorage`
- **Open saved character** and reload the last draft into the form
- **Create PDF** to download a printable character sheet from the captured data

## Tech stack

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [jsPDF](https://github.com/parallax/jsPDF) for PDF export
- Local **Lato** font files

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm (comes with Node.js)

## Getting started

1. Clone the repository and go into the project folder:

```bash
cd dnd-character-forge
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command         | Description                                      |
| --------------- | ------------------------------------------------ |
| `npm run dev`   | Start the development server                     |
| `npm run build` | Create a production build                        |
| `npm run start` | Run the production build locally                 |
| `npm run lint`  | Run ESLint                                       |

## How to use

1. On the home page, choose your language with the **EN / ES** button if needed.
2. Click **Start character design** / **Iniciar diseño de personaje**.
3. Fill in the character form on `/crear`.
4. Use the action buttons at the bottom:
   - **Save draft** — stores the character in `localStorage`
   - **Open saved character** — loads the last saved draft
   - **Create PDF** — downloads a PDF with the current form data

Language preference and character drafts are stored only in your browser; nothing is sent to a remote server.

## Project structure (high level)

```
app/
  page.tsx          # Landing page
  crear/page.tsx    # Character creation route
  layout.tsx        # Root layout, fonts, metadata
components/
  Landing.tsx
  CharacterForm.tsx
  LocaleProvider.tsx
lib/
  i18n.ts           # UI copy (ES / EN)
  dnd5e/            # Rules data, types, storage, PDF helpers
public/
  fonts/            # Lato font family
  images/           # Brand assets
```

## Color palette

- `#E0DD8E`
- `#03AACD`
- `#337DD1`
- `#C60A04`
- `#02B9CC`
- Plus white and black

## Credits

Site created by [quezadasergio](https://github.com/quezadasergio).

Dungeons & Dragons and related marks are trademarks of their respective owners. This project is a fan-made tool and is not affiliated with Wizards of the Coast.
