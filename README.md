# NodeOrbit

> Turn any relationship data into an interactive 3D nebula. No backend, no config — open it and explore.

<p align="center">
  <a href="README.zh-CN.md"><strong>🇨🇳 中文</strong></a>
</p>

<p align="center">
  <img src="assets/Headpic.png" width="860" alt="NodeOrbit" />
</p>

<p align="center">
  <img src="assets/demo.gif" width="860" alt="NodeOrbit demo" />
</p>

<p align="center">
  <a href="https://do-ooo.github.io/NodeOrbit/"><img src="https://img.shields.io/badge/🌐%20Live%20Demo-Open%20now-blue?style=for-the-badge" alt="Live Demo"></a>
  <a href="https://github.com/Do-ooo/NodeOrbit/stargazers"><img src="https://img.shields.io/github/stars/Do-ooo/NodeOrbit?style=for-the-badge" alt="GitHub Stars"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge" alt="License: MIT"></a>
  <a href="https://github.com/Do-ooo/NodeOrbit/releases"><img src="https://img.shields.io/badge/version-v1.0.0-blue?style=for-the-badge" alt="Version"></a>
</p>

---

## ✨ What can you do with it

- **Fandom knowledge graphs** —— the *Three-Body* universe, Marvel, GoT
- **Industry maps** —— the AI ecosystem, startup equity, tech stacks
- **Personal knowledge base** —— books, papers, concepts, notes
- **System architecture** —— services, dependencies, data flows
- **Social / collaboration graphs** —— teams, skills, projects

If you have **nodes** and **relationships**, they can glow in 3D.

## 🎯 Why we built it

Existing graph tools are either **too developer-oriented** (JSON only, D3 / G6) or **too static** (export an image, no exploration). NodeOrbit takes the middle path:

- **Good-looking by default** —— glowing particles, nebula clusters, smooth camera presets
- **Explorable** —— click a node to focus its first-degree network, drag to rotate, scroll to zoom, share the current view
- **Shareable** —— dataset, filters, and camera angles are all encoded in the URL hash
- **Embeddable** —— pure frontend, ready to deploy anywhere

## 🚀 Core Features

- **3D particle graph** —— glowing particle nodes and nebula-cluster layout powered by Three.js
- **Multiple layouts** —— Hub layout and Clustered layout, switch with one click
- **Structural clustering** —— automatic community detection via the Louvain algorithm
- **Rich interactions** —— node focus, neighbor highlighting, category / relation filtering, view sharing
- **Record & capture** —— record the animation to MP4 / WebM, or save the current view as a high-res PNG
- **Bilingual UI** —— toggle Chinese / English from the side menu
- **Collapsible sidebar** —— go fullscreen on the canvas, which adapts to window resizing
- **URL sharing** —— current dataset + filters + camera are all encoded in the link and restored on open

## 🏁 Quick Start

### Try it online

[**🌐 Open the Live Demo**](https://do-ooo.github.io/NodeOrbit/)

No install, no account — pick a dataset and start exploring.

### Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

Build for production:

```bash
npm run build
npm run preview
```

## 📦 Built-in Datasets

| Dataset | Nodes | Description |
|---------|-------|-------------|
| **AI Model Ecosystem** | ~90 | Companies, models, open-source frameworks, infra & key concepts |
| **Three-Body Universe** | ~80 | Characters, factions, civilizations & sci-fi concepts |
| **Demo Sample** | 11 | Minimal sample: team, skills & relationships |

Want to add your own data? See [Data Format](#-data-format) below.

## 🎮 Interaction Guide

| Action | Effect |
|--------|--------|
| Left-drag | Rotate the view |
| Scroll wheel | Zoom |
| Right-drag | Pan |
| Click a node | Focus its first-degree network (highlight neighbors, dim the rest) |
| Click empty space / click again | Exit focus mode |
| Drag sliders | Adjust particle size, label size, weight threshold |
| Share button | Copy a URL that restores the current view |
| Record button | Record the animation to MP4 / WebM |
| Screenshot | Save the current view as a PNG |

## 📥 Data Format

NodeOrbit accepts simple **JSON** data:

```json
{
  "meta": {
    "title": "My Graph",
    "description": "A short description"
  },
  "nodes": [
    { "id": "n1", "name": "Node A", "category": "Category A", "weight": 90 },
    { "id": "n2", "name": "Node B", "category": "Category B", "weight": 70 }
  ],
  "edges": [
    { "source": "n1", "target": "n2", "relation": "related", "weight": 85 }
  ]
}
```

- `weight`: 0–100, maps to node brightness and size
- `category`: determines node color and its nebula cluster
- Imports validate id uniqueness, weight range, and dangling edge references

> You can also import CSV / Excel / JSON files from the UI — headers are auto-detected.

## 🛠 Tech Stack

| Layer | Tech | Purpose |
|-------|------|---------|
| Framework | React 19 + Vite 6 | UI & build |
| Rendering | Three.js 0.184 | WebGL 3D engine |
| Styling | Tailwind CSS v4 | Atomic styles |
| Types | TypeScript 5.8 | Type safety |
| Layout | Custom 3D force-directed | Coulomb + Spring + Center pull |
| Render opt. | InstancedMesh, LOD, frustum culling | Smooth large-graph rendering |
| Clustering | Louvain (jlouvain) | Automatic community detection |

## 📄 License

[MIT](LICENSE) © 2026 Do-ooo

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=Do-ooo/NodeOrbit&type=Date)](https://star-history.com/#Do-ooo/NodeOrbit&Date)
