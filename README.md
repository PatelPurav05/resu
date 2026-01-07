# Resu - Modern Resume Builder

A modern, elegant resume builder that uses LaTeX for beautiful formatting while remaining accessible to users who don't know LaTeX through templates and quick-insert components.

## Features

- **LaTeX Editor** - Full-featured Monaco editor with syntax highlighting
- **Live PDF Preview** - See your changes in real-time
- **ATS-Optimized Templates** - Professional templates that pass applicant tracking systems
- **Export Options** - Download as PDF or DOCX
- **Quick Insert** - Add common resume sections with one click
- **ATS Compatibility Checker** - Real-time scoring and suggestions

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Styling**: SCSS with custom design tokens (matching portfolio aesthetic)
- **Editor**: Monaco Editor (same as VS Code)
- **PDF Rendering**: react-pdf with PDF.js
- **DOCX Export**: docx library
- **Fonts**: DM Sans, Instrument Serif, JetBrains Mono

## Design System

The UI follows a minimal, professional aesthetic with:
- Light theme with slate neutrals
- Indigo as the primary brand color
- Violet accents
- Subtle paper grain texture
- Translucent surfaces with backdrop blur
- Clean typography with serif headings

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
├── components/
│   ├── editor/            # LaTeX editor and PDF preview
│   ├── icons/             # SVG icon components
│   ├── layout/            # Header, Sidebar, EditorLayout
│   ├── sidebar/           # Template picker, quick actions, ATS checker
│   └── ui/                # Reusable UI components
├── lib/
│   └── templates/         # Resume templates
└── styles/                # Global styles and design tokens
```

## LaTeX Compilation

**Note**: This project provides the frontend for resume editing. To compile LaTeX to PDF, you'll need a backend service. Options include:

1. **Overleaf CLSI** - Self-hosted LaTeX compilation service
2. **LaTeX.Online API** - Third-party LaTeX compilation
3. **Texlive in Docker** - Run TeX Live in a container

## Templates

The app includes 4 ATS-optimized templates:
- **Professional Classic** - Traditional corporate format
- **Modern Minimal** - Sleek, contemporary design
- **Tech Simple** - Optimized for technical roles
- **Executive Bold** - For leadership positions

## Contributing

Contributions are welcome! Please read the contributing guidelines first.

## License

MIT License
