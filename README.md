# AlgoVision: Interactive Algorithm Visualizer 🚀

![React](https://img.shields.io/badge/React-19.2-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-7.3-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.2-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.35-0055FF?style=flat-square&logo=framer&logoColor=white)
![Web Audio API](https://img.shields.io/badge/Audio-Web_Audio_API-F59E0B?style=flat-square)
![Owner](https://img.shields.io/badge/Owner-Madhav_Khobare-8B5CF6?style=flat-square)

---

## Overview 🔭

**AlgoVision** is a modern, interactive algorithm visualization platform built to transform how developers and students understand classic computer science algorithms. By combining smooth **Framer Motion** animations, real-time **Web Audio API** sound synthesis, and an intuitive **Info / Pseudocode / Code** inspector, AlgoVision turns abstract data structures and step-by-step execution into a tactile visual playground.

Explore sorting arrays, interactive node-and-edge graph traversals, and weighted grid pathfinding—complete with instant **Dark & Light Mode** switching and full playback controls.

> *"Learn algorithms by watching every comparison, traversal, and shortest path come to life."*

<p align="center">
  <img src="docs/images/home-hero-dark.jpg" alt="AlgoVision Hero Landing Page" width="100%" />
</p>

---

## ✨ Key Features

### 📊 Sorting Visualizer
Watch **Bubble Sort**, **Selection Sort**, **Insertion Sort**, **Merge Sort**, and **Quick Sort** execute on dynamic bar charts with color-coded **Comparing**, **Swapping**, and **Sorted** states, adjustable array size, and real-time speed control.

### 🕸️ Interactive Graph Visualizer
Explore **Breadth-First Search (BFS)** and **Depth-First Search (DFS)** on weighted graphs. Pick any starting node, connect nodes interactively, generate fresh graphs on demand, and trace **Unvisited**, **Current**, and **Visited** states.

### 🗺️ Grid Pathfinding Visualizer
Find optimal paths using **Dijkstra's Algorithm** and **A\* Search** on an interactive 2D grid. Place or clear walls, reposition **Start** and **End** nodes, auto-generate mazes, and watch **Visited**, **Frontier**, and **Path** cells animate step by step.

### 🎛️ Granular Playback & Sound Synthesis
- **Play, Pause, Reset & Step**: Scrub through algorithms automatically or step through one operation at a time.
- **Dynamic Speed & Size Sliders**: Tune execution speed (`%`) and dataset size on the fly.
- **Built-in Web Audio Engine**: Zero-dependency synthesized tones mapped to array values and traversal steps (toggleable from the navbar).

### 📖 Live Explanation & Complexity Panel
Every visualizer includes a synchronized side panel with three tabs—**Info**, **Pseudocode**, and **Code**—alongside **Best**, **Average**, **Worst**, and **Space** complexity cards.

### 🌓 Sleek Dual-Theme UI
Switch seamlessly between a deep cosmic **Dark Mode** and a crisp **Light Mode** with glassmorphic cards and responsive layouts.

---

## 📸 Visual Showcase

### 🎬 Intro Splash & Algorithm Categories
| Cinematic Intro Splash | Algorithm Categories |
| :---: | :---: |
| <img src="docs/images/intro-splash.jpg" alt="Hustlers Production Intro Splash" width="100%" /> | <img src="docs/images/home-categories-dark.jpg" alt="Algorithm Categories" width="100%" /> |

### 📊 Sorting Visualizer (Dark & Light Modes)
| Dark Mode | Light Mode |
| :---: | :---: |
| <img src="docs/images/sorting-dark.png" alt="Sorting Visualizer Dark Mode" width="100%" /> | <img src="docs/images/sorting-light.png" alt="Sorting Visualizer Light Mode" width="100%" /> |

### 🕸️ Graph Visualizer
<p align="center">
  <img src="docs/images/graph-dark.png" alt="Graph Visualizer Dark Mode" width="90%" />
</p>

### 🗺️ Pathfinding Visualizer (Dark & Light Modes)
| Dark Mode | Light Mode |
| :---: | :---: |
| <img src="docs/images/pathfinding-dark.png" alt="Pathfinding Visualizer Dark Mode" width="100%" /> | <img src="docs/images/pathfinding-light.png" alt="Pathfinding Visualizer Light Mode" width="100%" /> |

---

## 🧠 Supported Algorithms & Complexity

### Sorting Algorithms
| Algorithm | Best | Average | Worst | Space |
| :--- | :---: | :---: | :---: | :---: |
| **Bubble Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| **Insertion Sort** | $O(n)$ | $O(n^2)$ | $O(n^2)$ | $O(1)$ |
| **Merge Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ | $O(n)$ |
| **Quick Sort** | $O(n \log n)$ | $O(n \log n)$ | $O(n^2)$ | $O(\log n)$ |

### Graph & Pathfinding Algorithms
| Category | Algorithm | Time Complexity | Space Complexity |
| :--- | :--- | :---: | :---: |
| **Graph Traversal** | Breadth-First Search (BFS) | $O(V + E)$ | $O(V)$ |
| **Graph Traversal** | Depth-First Search (DFS) | $O(V + E)$ | $O(V)$ |
| **Pathfinding** | Dijkstra's Algorithm | $O(V^2)$ | $O(V)$ |
| **Pathfinding** | A\* Search | $O(E \log V)$ | $O(V)$ |

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend Framework** | React 19 (`react`, `react-dom`) |
| **Routing** | React Router v7 (`react-router-dom`) |
| **Animations** | Framer Motion (`framer-motion`) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) |
| **Build Tool** | Vite 7 (`vite`, `@vitejs/plugin-react`) |
| **Audio Feedback** | Native Web Audio API (`src/utils/soundEffects.js`) |
| **Linting** | ESLint 9 (`eslint`, `eslint-plugin-react-hooks`) |

---

## 📂 Project Structure

```text
AlgoVision/
├── docs/
│   └── images/                  # Screenshots used in documentation
├── public/                      # Static public assets
├── src/
│   ├── algorithms/              # Algorithm implementations & step generators
│   │   ├── astar.js
│   │   ├── bfs.js
│   │   ├── bubbleSort.js
│   │   ├── dfs.js
│   │   ├── dijkstra.js
│   │   ├── insertionSort.js
│   │   ├── mergeSort.js
│   │   ├── quickSort.js
│   │   └── selectionSort.js
│   ├── components/              # Reusable UI & canvas components
│   │   ├── AlgorithmCard/
│   │   ├── ArrayCanvas/
│   │   ├── ControlPanel/
│   │   ├── ExplanationPanel/
│   │   ├── GraphCanvas/
│   │   ├── IntroScreen/
│   │   ├── Navbar/
│   │   ├── PlayPauseButton/
│   │   ├── ResetButton/
│   │   └── SpeedSlider/
│   ├── pages/                   # Route views
│   │   ├── Home/
│   │   ├── SortingVisualizer/
│   │   ├── GraphVisualizer/
│   │   └── PathfindingVisualizer/
│   ├── utils/                   # Animation, generators & Web Audio engine
│   │   ├── animationController.js
│   │   ├── graphGenerator.js
│   │   ├── gridGenerator.js
│   │   └── soundEffects.js
│   ├── App.jsx                  # Theme context, intro screen & router
│   ├── index.css                # Global & Tailwind styles
│   └── main.jsx                 # Application entry point
├── netlify.toml                 # Netlify SPA build & redirect config
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `18+` and **npm** installed on your machine.

### Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/MadhavK3/AlgoVision.git
   cd AlgoVision
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server with HMR |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |

---

## 🌐 Deployment

AlgoVision includes a pre-configured `netlify.toml` for single-page application routing:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

Push the repository to GitHub and connect it to **Netlify** (or any static host such as Vercel or GitHub Pages) to deploy automatically.

---

## 👤 Author & Ownership

**Madhav Khobare** — Project Owner & Maintainer  
- GitHub: [@MadhavK3](https://github.com/MadhavK3)
- Repository: [MadhavK3/AlgoVision](https://github.com/MadhavK3/AlgoVision)

---

<p align="center">
  Built with ❤️ by <strong>Hustlers Production</strong> • Owned by <strong>Madhav Khobare</strong>
</p>
