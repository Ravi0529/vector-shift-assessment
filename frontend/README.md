# VectorShift Pipeline Builder - Frontend

This is the frontend interface for the VectorShift technical assessment. It is built using **React**, **ReactFlow** (for node canvas operations), and styled using **Tailwind CSS**.

---

## Technology & Theme Setup

- **Core**: React 18 & ReactFlow 11
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Brand Palette**:
  - Primary Theme Accent: `#513dd9` (VectorShift Indigo-Purple)
  - Layout Tone: Neutral white surface layers paired with soft background tints (`#f8f7fc`).

---

## Installation & Configuration

### Prerequisites

Make sure you have **Node.js** (version 16 or higher) and **npm** installed.

### Setup Steps

1. Navigate to this directory:
   ```bash
   cd frontend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```

---

## Scripts & Commands

In the project directory, you can run the following npm commands:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.
The page will reload automatically if you make edits to any files in `src/`.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.
The build is minified and the filenames include hashes.

---

## Key File Structure

- `src/App.js`: Configures the base page layout, headers, and footer.
- `src/index.css`: Imports Google Fonts and defines ReactFlow style overrides.
- `src/toolbar.js`: Library of available draggable nodes.
- `src/draggableNode.js`: Pill template for draggable items in the toolbar.
- `src/components/baseNode.js`: The abstract node component wrapper.
- `src/nodes/`: Directory containing all node types inheriting from `BaseNode`.
- `src/submit.js`: Submit button and validation result modal.
- `src/ui.js`: ReactFlow canvas component and drop calculations.
