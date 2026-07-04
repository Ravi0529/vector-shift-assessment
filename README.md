# VectorShift Frontend Technical Assessment

This repository contains the completed frontend technical assessment for the **VectorShift** recruiting process. The goal of this assessment was to build a flexible, modular node-based pipeline builder with professional styling, template variable detection, and a FastAPI backend integration.

---

## Assessment Requirements & Solutions Implemented

### Part 1: Node Abstraction

- **The Problem**: Creating nodes by copying/pasting duplicates a lot of code, making maintenance hard as node libraries grow.
- **Our Solution**:
  - Designed a highly customizable and reusable `BaseNode` component in `frontend/src/components/baseNode.js`.
  - This base component abstractly handles handles (ports), label tags, custom header icons, widths, auto-resizing text fields, deletion commands, and nested form children.
  - Created **5 new nodes** leveraging this abstraction:
    - `ApiRequestNode` (API request configurations)
    - `JsonParserNode` (JSON path syntax checking)
    - `KnowledgeNode` (Chunk size, embedders, and documents)
    - `WebSearchNode` (Search providers and limits)
    - `VectorSearchNode` (Collection names, top K, metrics)
  - All nodes (including the original `Input`, `Output`, `LLM`, and `Text` nodes) now cleanly inherit from `BaseNode`.

### Part 2: Styling

- **The Problem**: The initial template has no significant styling.
- **Our Solution**:
  - Completely redesigned the application with a premium, modern **white and deep purple theme** (`#513dd9` primary) matching VectorShift's official brand guidelines.
  - Utilized **pure Tailwind CSS** for a clean, responsive layout.
  - Added frosted-glass headers, elevated shadows, smooth hover transitions (`scale-103`), unified form layouts, custom purple-dotted grid overlays, and responsive stat badges.
  - Fixed browser drag-and-drop conflicts by introducing `pointer-events-none` on inner elements, ensuring nodes can be reliably dropped from the toolbar anywhere on the canvas.

### Part 3: Text Node Logic

- **The Problem**: Text boxes need dynamic sizing, and users should be able to define variables using double curly braces (e.g. `{{ variable }}`).
- **Our Solution**:
  - Utilized `react-textarea-autosize` for dynamic vertical sizing as text is entered.
  - Implemented a regular expression parser (`/\{\{\s*([A-Za-z_$][\w$]*)\s*\}\}/g`) to detect variable placeholders inside inputs.
  - Dynamically generates matching Target Handles on the left side of the `Text` node as the user types variables in real time.

### Part 4: Backend Integration

- **The Problem**: Nodes and edges should be sent to the backend to calculate sizes and verify whether the workflow forms a Directed Acyclic Graph (DAG).
- **Our Solution**:
  - Updated the `SubmitButton` to POST to the `/pipelines/parse` endpoint.
  - Built out the FastAPI endpoints in Python (`backend/main.py`) to run Kahn's algorithm (topological sorting) to determine if the pipeline is a DAG, and verify input/output validity.
  - Replaced default alert popups with a beautiful, custom-animated Modal dialog displaying node counts, edge counts, and valid pipeline statuses with checkmark badges.

---

## Getting Started

To run the application, you will need **Node.js (v16+)** and **Python 3.9+** installed on your system.

### Option 1: Start the Backend (Python / FastAPI)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment and activate it:

   ```bash
   # Windows
   python -m venv .venv
   .venv\Scripts\activate

   # macOS/Linux
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the FastAPI dev server:
   ```bash
   uvicorn main:app --reload
   ```
   _The backend will run on [http://localhost:8000](http://localhost:8000)_.

---

### Option 2: Start the Frontend (React / ReactFlow)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm packages:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   _The frontend will open on [http://localhost:3000](http://localhost:3000)_.
