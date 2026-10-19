# Worksheet Generator

A PWA (Progressive Web App) for teachers to create and export educational worksheets quickly.

## Features

- **15 Worksheet Generators:**
  - 📝 Crossword Puzzle
  - 🔍 Word Search
  - 🔗 Matching Lists
  - 🔀 Word Scramble
  - 🖼️ Word Search + Images
  - 📷 Matching + Images
  - ✍️ Spelling Test
  - ✏️ Word Tracer
  - ➕ Math Worksheet
  - 🃏 Find Identical Pairs
  - 🎯 Bingo
  - 📚 Flashcards
  - 🔐 Cryptogram
  - 🧩 Maze
  - 🔢 Sudoku

- **Live Preview** - See your worksheet as you configure it
- **Export Options** - PDF, PNG, DOCX formats
- **Template System** - Save and load templates
- **Bilingual** - Vietnamese and English support
- **PWA** - Works offline

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## Technology Stack

- **React 19** + **TypeScript** + **Vite**
- **jsPDF** + **html2canvas** for PDF export
- **html2canvas** for high-resolution PDF/PNG export
- **docx** for Word document export
- **i18next** for internationalization
- **IndexedDB** for local storage

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── common/       # Form elements, Modal
│   ├── editor/       # Editor layout
│   ├── paper/        # Paper preview
│   └── toolbar/      # Toolbar with export
├── generators/       # 15 worksheet generators
├── pages/           # HomePage, EditorPage
├── services/        # Export, Storage
├── hooks/           # useUndoRedo
├── i18n/            # Translations (en/vi)
├── types/           # TypeScript types
└── utils/           # Validation utilities
```

## License

MIT


## Hono trên Cloudflare Workers

Worker HTTP dùng Hono tại `worker/index.mjs`. File tĩnh được Cloudflare phục vụ
trực tiếp; chỉ đường dẫn động mới chạy Worker. Mỗi project deploy độc lập.

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm dev:worker     # thử Worker và assets trên máy
pnpm check:worker   # bundle thử, không publish
pnpm run deploy         # Wrangler tự build một lần trước khi deploy
```

Health của Worker: `/api/health`. Giữ `pnpm dev` cho workflow frontend hiện có.
Cấu hình domains và bindings nằm trong `wrangler.jsonc`; secrets dùng
`pnpm exec wrangler secret put TEN_SECRET`, không đưa vào file assets.

### Kiểm thử trình duyệt

`pnpm test:e2e` kiểm tra 15 công cụ, theme/ngôn ngữ, template và xuất file.
Test dùng ảnh fixture cho `image.pollinations.ai` để kiểm tra UI/export độc lập với
quota hoặc xác thực của nhà cung cấp ảnh AI. Tình trạng endpoint AI trực tiếp cần
kiểm tra riêng; trong lần xác minh triển khai 2026-10-19 endpoint trả HTTP 402.
`pnpm test:pwa` kiểm tra service worker và shell offline trên bản build production.
