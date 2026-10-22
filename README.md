# Pokitch
Mathematical game about graph of a function.
# 🎯 Pokitch

> A browser-based mathematical PvP game about guessing functions by their graph intersections.

## 📖 About the Project

**Pokitch** is a competitive math game for two players. Players take turns trying to guess their opponent's secret mathematical function by analyzing the intersection points of their graphs.

On each turn, a player submits a function, and the system plots it, revealing the points where it intersects with the secret function. Based on these points, players must deduce the exact form of the hidden function. 

The game combines logic, mathematical intuition, and competitive excitement. It is designed for both math practice (training mode) and fast online duels with friends or random opponents.

> **Status:** Currently in active development (Beta). The core architecture and math engine are being built.

## ✨ Features & Roadmap

- [x] **Mathematical Core:** Safe, precise calculations of function intersections.
- [x] **Graph Rendering:** Real-time visualization of functions and intersection points.
- [ ] **Game Modes:**
  - [ ] Local Game (two players on one device)
  - [ ] Online Duels (WebSocket-based matchmaking)
  - [ ] Training Mode (play against a bot)
- [ ] **Difficulty Levels:** From simple linear functions to complex trigonometric and logarithmic combinations.
- [ ] **User System:** Accounts, profiles, and game history.
- [ ] **Rating & Leaderboard:** ELO-based ranking system.
- [ ] **Localization:** Full support for English and Russian.

## 🛠 Tech Stack

This project is built using a modern full-stack architecture:

**Frontend:**
- **React** (with **TypeScript**) — UI and state management.
- **Graphing Library:** `function-plot` / `graphlyjs` (for rendering mathematical functions).

**Backend:**
- **Python** with **FastAPI** — REST API and WebSocket server.
- **SQLAlchemy** — ORM for database interactions.
- **PostgreSQL** — Relational database.

**Math Engine:**
- Custom analytical solver (Discriminant method for linear, quadratic, and hyperbolic functions).
- *No numerical approximations (like Newton's method) needed for accurate results.*

