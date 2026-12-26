# Algo-Vision: DSA Visualizer

> An interactive platform for learning data structures and algorithms. Watch sorting and searching run step by step, race algorithms side by side, explore core data structures and ask an AI tutor.

![React 19](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&labelColor=555555&logo=react&logoColor=white)
![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&labelColor=555555&logo=vite&logoColor=white)
![JavaScript ES2020+](https://img.shields.io/badge/JavaScript-ES2020+-F7DF1E?style=flat-square&labelColor=555555&logo=javascript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&labelColor=555555&logo=tailwindcss&logoColor=white)
![React Router 7](https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&labelColor=555555&logo=reactrouter&logoColor=white)
![Motion 12](https://img.shields.io/badge/Motion-12-FFF312?style=flat-square&labelColor=555555&logo=framer&logoColor=white)
![Node.js 18+](https://img.shields.io/badge/Node.js-18+-5FA04E?style=flat-square&labelColor=555555&logo=nodedotjs&logoColor=white)
![Express 5](https://img.shields.io/badge/Express-5-000000?style=flat-square&labelColor=555555&logo=express&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Gemini-AI_tutor-8E75B2?style=flat-square&labelColor=555555&logo=googlegemini&logoColor=white)

> [!WARNING]
> **The AI tutor needs a one-line update.** The backend requests `gemini-2.0-flash`, which Google shut down on 1 June 2026. Change the model name in `backend/server.js` (see [Getting started](#getting-started)).
>
> **Local development only.** The backend has no authentication or rate limiting. Read [Security](#security) before deploying it.

![Algo-Vision visualizer](public/Visualizer.png)

---

## Contents

- [Features](#features)
- [Algorithms](#algorithms)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Usage](#usage)
- [API reference](#api-reference)
- [Adding an algorithm](#adding-an-algorithm)
- [Screenshots](#screenshots)
- [Known limitations](#known-limitations)
- [Security](#security)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Features

| Feature | Description |
|---|---|
| Step-by-step playback | Play, pause, step forward, step back, reset and adjust delay (50 to 500 ms) |
| Race mode | Run several sorting algorithms on the same input and compare them |
| Leaderboard | Names the race winner by **fewest visualization steps**, not execution time |
| Custom input | Enter your own numbers, search target, or knapsack items and capacity |
| Two views | Switch between boxes and bars |
| Learning panels | Pseudocode and explanations alongside the animation |
| Data structures | Interactive stack, queue, linked list and array |
| AI tutor | Gemini-powered DSA chat with PDF export of the conversation |
| Quick search | Jump to a sorting algorithm from the navigation bar |
| Feedback form | Sends messages by email through Gmail SMTP |

## Algorithms

| Algorithm | Best | Average | Worst | Extra space |
|---|---|---|---|---|
| Bubble Sort (early exit variant in pseudocode) | O(n²)* | O(n²) | O(n²) | O(1) |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) |
| Quick Sort (last element pivot) | O(n log n) | O(n log n) | O(n²) | O(log n) average, O(n) worst |
| Linear Search | O(1) | O(n) | O(n) | O(1) |
| Binary Search | O(1) | O(log n) | O(log n) | O(1) |
| 0/1 Knapsack | O(nW) | O(nW) | O(nW) | O(nW) |

\* The implemented Bubble Sort does not stop early, so it takes O(n²) even on sorted input.

These are the complexities of the algorithms themselves. The visualizer also stores a snapshot for every step, which uses additional memory.

## Architecture

```mermaid
flowchart LR
    subgraph Browser["React single-page app (Vite)"]
        UI["Sidebar and controller"] --> H["handleAlgorithm"]
        H --> G["Generator functions"]
        G --> S["Step snapshots"]
        S --> R["SVG renderer"]
        CHAT["DSA tutor"]
        FORM["Feedback form"]
    end
    CHAT -->|POST /api/chat| API["Express server :3000"]
    FORM -->|POST /api/send-feedback| API
    API --> GEM["Google Gemini"]
    API --> SMTP["Gmail SMTP"]
```

All visualizations run in the browser. The backend is only needed for the tutor and the feedback form.

### How playback works

Each algorithm is a JavaScript generator that yields a snapshot after each meaningful operation:

```js
{ array: [3, 5, 8], compare: [0, 1], swap: [], sorted: [2] }
```

All snapshots are collected up front, and playback moves an index through them. This makes pausing and stepping backwards straightforward.

## Project structure

```
DSA-Visualizer/
├── backend/
│   ├── server.js              # Express API
│   └── utils/mailer.js        # Nodemailer transport
├── public/                    # Screenshots and redirect rule
├── src/
│   ├── App.jsx                # Routes: / and /Visualizer
│   ├── assets/
│   └── components/
│       ├── Home.jsx
│       ├── Navbar.jsx
│       ├── Sidebar.jsx        # Algorithm selection
│       ├── Controller.jsx     # Inputs and playback
│       ├── Visualizer.jsx     # State and layout
│       ├── RenderBars.jsx     # SVG rendering
│       ├── handleAlgorithm.js # Algorithm registry
│       ├── Pseudocode.jsx
│       ├── AlgoContent.jsx
│       ├── DSAChatbot.jsx
│       ├── DataStructures/
│       ├── SortingAlgorithms/
│       ├── SearchingAlgorithms/
│       └── DynamicProgramming/
├── package.json
└── vite.config.js
```

## Getting started

### Prerequisites

- Node.js 18, 20 or 22+
- For the tutor: a Gemini API key
- For the backend to start: Gmail SMTP credentials (use an app password)

### 1. Clone and install

```bash
git clone https://github.com/theasynccoder/DSA-Visualizer.git
cd DSA-Visualizer
npm install
cd backend && npm install && cd ..
```

### 2. Configure

Root `.env`:

```env
VITE_API_URL=http://localhost:3000
```

`backend/.env`:

```env
PORT=3000
GEMINI_API_KEY=your_gemini_api_key
SMTP_USER=your_address@gmail.com
SMTP_PASS=your_gmail_app_password
FEEDBACK_RECEIVER=recipient@example.com
```

The server refuses to start without `SMTP_USER` and `SMTP_PASS`, even if you only want the tutor.

### 3. Update the Gemini model

In `backend/server.js`, replace `gemini-2.0-flash` with a current model, such as Google's recommended replacement `gemini-3.6-flash`. Check the [deprecation schedule](https://ai.google.dev/gemini-api/docs/deprecations) first.

### 4. Run

```bash
# Terminal 1
cd backend
npm start

# Terminal 2, from the repository root
npm run dev
```

Open `http://localhost:5173`. Keep the backend on port 3000, because the feedback form has that address hard-coded.

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Serve the build locally |
| `npm run lint` | Run ESLint (currently reports errors) |

### Deployment

The frontend builds to static files. `public/_redirects` handles client-side routing on hosts such as Netlify; other hosts need an equivalent rewrite. Set `VITE_API_URL` at build time, deploy the backend separately, and replace the hard-coded feedback URL in `Home.jsx`.

## Usage

1. Open **Visualizer** and pick a category in the sidebar.
2. Select an algorithm. For a comparison, enable **Race Mode** and select several.
3. Type numbers separated by spaces, for example `42 7 19 3`, then click **Apply**.
4. For searching, also enter a target. The array must be sorted, and the app offers to sort it.
5. For knapsack, enter `weight,value` pairs such as `2,3 3,4 4,5`, set a capacity and click **Apply**.
6. Use the playback controls for sorting and searching.

## API reference

### `POST /api/chat`

```json
{ "message": "Explain quick sort", "systemInstruction": "You are a DSA instructor..." }
```

Returns `{ "response": "..." }`, or status 500 with `{ "error": "..." }`.

### `POST /api/send-feedback`

```json
{ "name": "Asha", "email": "asha@example.com", "message": "Great tool!" }
```

Returns `{ "success": true }`, or status 500 with `success: false`.

## Adding an algorithm

1. Write a generator in the matching folder under `src/components/` that yields snapshots.
2. Register it in `handleAlgorithm.js`.
3. Add it to the list and to `supportedAlgorithms` in `Sidebar.jsx`.
4. Add its pseudocode to `Pseudocode.jsx` and its explanation to `AlgoContent.jsx`.
5. To make it searchable, add it to `Navbar.jsx`.

## Screenshots

| Controller | Progress view |
|---|---|
| ![Controller](public/image.png) | ![Progress view](public/image-1.png) |

| Multiple selection | Algorithm search |
|---|---|
| ![Multiple selection](public/image-2.png) | ![Algorithm search](public/image-3.png) |

![Leaderboard](public/image-4.png)

## Known limitations

- Applying a typed array for sorting or searching raises a `ReferenceError` (`searchTarget` is undefined in `handleInput`). The view still updates through a React effect.
- Linear Search also asks for a sorted array, although it does not need one.
- Knapsack shows the final table only; it has no playback controls.
- The bar view is not designed for negative numbers.
- A search target of `0` appears as an empty field.
- The main JavaScript bundle is about 1.26 MB before compression.
- There are no automated tests.
- `nodemailer` is imported but not listed directly in `backend/package.json` (it lists `node-mailer`). Run `npm install nodemailer` in `backend/` to declare it.

## Security

| Issue | Recommended fix |
|---|---|
| The client supplies `systemInstruction`, so anyone can use your Gemini key for any purpose | Keep the instruction on the server |
| No rate limiting or authentication | Add throttling and input size limits |
| CORS allows all origins | Allow only your frontend's origin |
| Feedback fields are inserted into email HTML without escaping | Escape or send plain text, and validate inputs |
| The feedback endpoint returns raw error messages | Return a generic message |

Chat messages are sent to Google, and feedback is sent by email. Do not enter sensitive information.

## Roadmap

- Graph algorithms: BFS, DFS, Dijkstra, Prim, Kruskal
- More dynamic programming: Fibonacci, LCS, LIS
- Greedy algorithms: Activity Selection, Huffman Coding
- Line-by-line pseudocode highlighting
- Custom themes and drag-and-drop graph building
- Tests for every generator

## Contributing

1. Fork the repository and create a feature branch.
2. Make focused changes and confirm `npm run build` succeeds.
3. Never commit `.env` files.
4. Open a pull request.

## License

No license file is included for the project, so reuse rights are not granted by default. (`backend/package.json` declares ISC for the backend package.) Add a root `LICENSE` to state the terms.
