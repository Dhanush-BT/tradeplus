# 🌐 TradePulse — AI-Driven Global Trade Intelligence Platform

> **Predict. Comply. Export.**
>
> TradePulse is an AI-native intelligence platform built for SMEs (Small & Medium Enterprises) to unlock global trade corridors through predictive analytics, real-time surplus detection, digital twin simulation, and automated compliance tools.

---

## 📋 Table of Contents

1. [Project Overview](#-project-overview)
2. [Tech Stack](#-tech-stack)
3. [Folder Structure](#-folder-structure)
4. [How to Run the Project](#-how-to-run-the-project)
5. [Application Flow (Top-Level)](#-application-flow-top-level)
6. [Authentication System](#-authentication-system)
7. [Pages & Their Purpose](#-pages--their-purpose)
   - [Landing Page (`/`)](#1-landing-page-)
   - [Login (`/login`)](#2-login-page-login)
   - [Sign Up (`/signup`)](#3-signup-page-signup)
   - [Home / Social Feed (`/home`)](#4-home--social-feed-home)
   - [Dashboard (`/dashboard`)](#5-dashboard-dashboard)
   - [Command Centre (`/command-centre`)](#6-command-centre-command-centre)
   - [Digital Twin (`/digital-twin`)](#7-digital-twin-digital-twin)
   - [Surplus Detection (`/surplus-detection`)](#8-surplus-detection-surplus-detection)
8. [Component Architecture](#-component-architecture)
9. [Navigation System](#-navigation-system)
10. [Routing Flow](#-routing-flow)
11. [Data Flow Diagram](#-data-flow-diagram)
12. [Key Concepts Explained](#-key-concepts-explained)

---

## 🌍 Project Overview

TradePulse is a React-based single-page application (SPA) that gives traders, logistics leads, and SME exporters real-time visibility into:

- **Global trade corridor opportunities** — where to export and when
- **Inventory surplus alerts** — AI-detected surplus with routing recommendations
- **Digital twin simulations** — model trade scenarios before committing
- **Compliance and SECV scores** — Supplier Export Capability Verification readiness
- **A social trading feed** — a LinkedIn-style community for trade insights

---

## 🛠 Tech Stack

| Technology          | Purpose                              |
|---------------------|--------------------------------------|
| **React 19**        | Core UI library (component-based)    |
| **Vite 7**          | Lightning-fast dev server & bundler  |
| **React Router v7** | Client-side routing between pages    |
| **Lucide React**    | Icon library for clean SVG icons     |
| **Material Symbols**| Google icon font for dashboard icons |
| **Vanilla CSS**     | All styling — no Tailwind or Bootstrap |
| **localStorage**    | Auth persistence (no backend needed) |
| **Inter + Space Grotesk** | Google Fonts for typography   |

---

## 📁 Folder Structure

```
tradepulse/
├── index.html                    ← Entry HTML, loads fonts & sets meta tags
├── vite.config.js                ← Vite configuration (React plugin)
├── package.json                  ← Dependencies & npm scripts
│
└── src/
    ├── main.jsx                  ← React app entry point (mounts <App />)
    ├── App.jsx                   ← Root component: defines ALL routes
    ├── index.css                 ← Global CSS variables, resets, design tokens
    │
    ├── context/
    │   └── AuthContext.jsx       ← Global authentication state (login, signup, logout)
    │
    ├── assets/                   ← Static image/asset files
    │
    ├── pages/                    ← Full page components (one per route)
    │   ├── LandingPage.jsx       ← Public homepage at "/"
    │   ├── Login.jsx             ← Login form at "/login"
    │   ├── SignUp.jsx            ← Registration form at "/signup"
    │   ├── Home.jsx              ← Social feed / dashboard home at "/home"
    │   ├── Dashboard.jsx         ← Analytics dashboard at "/dashboard"
    │   ├── CommandCentre.jsx     ← Trade command centre at "/command-centre"
    │   ├── DigitalTwin.jsx       ← Map simulator at "/digital-twin"
    │   └── SurplusDetection.jsx  ← Surplus engine at "/surplus-detection"
    │
    └── components/               ← Reusable UI components
        │
        ├── (Landing Page sections)
        │   ├── Navbar.jsx / .css         ← Top navigation bar
        │   ├── Hero.jsx / .css           ← Hero banner with animated stats
        │   ├── ValueChain.jsx / .css     ← Value chain explainer section
        │   ├── Audience.jsx / .css       ← Target audience section
        │   ├── Opportunity.jsx / .css    ← Market opportunity section
        │   ├── Team.jsx / .css           ← Team showcase
        │   ├── CTA.jsx / .css            ← Call-to-action section
        │   ├── Footer.jsx / .css         ← Site footer
        │   └── Logo.jsx / .css           ← Reusable brand logo component
        │
        ├── dashboard/           ← Shared layout components (used across all app pages)
        │   ├── SideNav.jsx / .css        ← Persistent left sidebar navigation
        │   ├── DashHeader.jsx            ← Top header for the Home page
        │   ├── DashSidebar.jsx           ← Left content sidebar (profile/filters)
        │   ├── DashComposer.jsx          ← Post composer widget
        │   ├── FeedArticle.jsx           ← Individual trade news card
        │   └── DashRightSidebar.jsx      ← Right sidebar (alerts, trending)
        │
        ├── dash/                ← Dashboard page widgets
        │   ├── DBStatCards.jsx           ← KPI stat cards row
        │   ├── DBForecastChart.jsx       ← Demand forecast chart
        │   ├── DBCorridorPerf.jsx        ← Corridor performance bars
        │   ├── DBCompliance.jsx          ← Compliance score widget
        │   ├── DBDigitalTwin.jsx         ← Quick digital twin widget
        │   └── DBNextActions.jsx         ← AI-recommended actions
        │
        ├── command/             ← Command Centre page components
        │   ├── CmdStatCards.jsx          ← Live KPI stat cards
        │   ├── CmdCorridorMap.jsx        ← Interactive trade corridor map (SVG)
        │   ├── CmdLivePulse.jsx          ← Real-time pulse feed
        │   ├── CmdForecast.jsx           ← Forecast chart
        │   └── CmdLeaderboard.jsx        ← Corridor leaderboard
        │
        ├── digitaltwin/         ← Digital Twin page components
        │   ├── DTMap.jsx                 ← 3D-style globe SVG with trade arcs
        │   ├── DTLiveMetrics.jsx         ← Live corridor metric cards
        │   ├── DTScenarioRecs.jsx        ← AI scenario recommendations
        │   └── DTSliders.jsx             ← Interactive parameter sliders
        │
        └── surplus/             ← Surplus Detection page components
            ├── SDStatCards.jsx           ← Surplus KPI cards
            ├── SDInventoryTable.jsx      ← Inventory analysis table (with SECV scores)
            ├── SDRightPanels.jsx         ← Market demand & pricing right panels
            └── SDBottomPanels.jsx        ← Route analysis & risk panels
```

---

## 🚀 How to Run the Project

### Prerequisites

Make sure the following are installed on your system:

- **Node.js** (v18 or higher) — [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Step 1 — Navigate to the project directory

```bash
cd path/to/project/tradepulse
```

### Step 2 — Install dependencies

```bash
npm install
```

This will install all packages listed in `package.json`, including React, Vite, React Router, and Lucide.

### Step 3 — Start the development server

```bash
npm run dev
```

The app will open at: **http://localhost:5173**

### Step 4 — Build for production (optional)

```bash
npm run build
```

Built files will be output to the `dist/` folder.

### Step 5 — Preview the production build (optional)

```bash
npm run preview
```

---

## 🗺 Application Flow (Top-Level)

```
Browser visits URL
        │
        ▼
   index.html          ← Loads fonts, sets meta tags
        │
        ▼
   src/main.jsx        ← Mounts <App /> into <div id="root">
        │
        ▼
   src/App.jsx         ← Wraps everything in <AuthProvider> + <BrowserRouter>
        │              ← Defines all route → page mappings
        │
        ▼
  React Router         ← Matches current URL to a page component
        │
   ┌────┴─────────────────────────────────────────┐
   │                                              │
   ▼                                              ▼
Public Routes                              App Routes (after login)
/           → LandingPage                  /home              → Home
/login      → Login                        /dashboard         → Dashboard
/signup     → SignUp                       /command-centre    → CommandCentre
                                           /digital-twin      → DigitalTwin
                                           /surplus-detection → SurplusDetection
```

---

## 🔐 Authentication System

Authentication is handled entirely in the browser using **localStorage** — no backend server required.

### How it works

```
┌──────────────────────────────────────────┐
│           AuthContext.jsx                │
│                                          │
│  State: user = { id, fullname, email }   │
│  or user = null (if not logged in)       │
│                                          │
│  Functions:                              │
│  ┌─────────────────────────────────┐     │
│  │ signup({ fullname, email, pwd }) │     │
│  │  → saves to localStorage        │     │
│  │  → auto-logs in user            │     │
│  └─────────────────────────────────┘     │
│  ┌─────────────────────────────────┐     │
│  │ login({ email, password })      │     │
│  │  → finds user in localStorage   │     │
│  │  → sets session                 │     │
│  └─────────────────────────────────┘     │
│  ┌─────────────────────────────────┐     │
│  │ logout()                        │     │
│  │  → clears session               │     │
│  └─────────────────────────────────┘     │
└──────────────────────────────────────────┘
```

### localStorage Keys

| Key                   | Contains                        |
|-----------------------|---------------------------------|
| `tradepulse_users`    | JSON array of all registered users |
| `tradepulse_session`  | JSON object of the currently logged-in user |

### Auth Flow Diagram

```
User visits /signup
      │
      ▼
Fills in: Full Name, Email, Password
      │
      ▼
signup() is called
      │
      ├── Email already exists? → Show error
      │
      └── New user?
            │
            ▼
      Generate UUID, save to tradepulse_users in localStorage
            │
            ▼
      Auto-login → save session to tradepulse_session
            │
            ▼
      Redirect to /home ✅

─────────────────────────────────────

User visits /login
      │
      ▼
Fills in: Email, Password
      │
      ▼
login() is called
      │
      ├── No match found? → Show "Invalid email or password"
      │
      └── Match found?
            │
            ▼
      Save session to tradepulse_session in localStorage
            │
            ▼
      Redirect to /home ✅

─────────────────────────────────────

User clicks Logout (in SideNav)
      │
      ▼
logout() is called
      │
      ▼
tradepulse_session removed from localStorage
      │
      ▼
user state = null → user sees unauthenticated state
```

### Using Auth in Components

Any component can access auth state using the `useAuth()` hook:

```jsx
import { useAuth } from '../context/AuthContext';

const MyComponent = () => {
  const { user, isAuthenticated, login, signup, logout } = useAuth();
  // ...
};
```

---

## 📄 Pages & Their Purpose

### 1. Landing Page (`/`)

The **public homepage**. Seen by anyone who visits the site without logging in.

**Built from these sections:**

```
<LandingPage>
  ├── <Navbar />         ← Top navigation with logo + Login/SignUp links
  ├── <Hero />           ← Hero banner: "Predict. Comply. Export." + animated stats card
  ├── <ValueChain />     ← Explains the core value: Detect → Route → Comply → Export
  ├── <Audience />       ← Who is TradePulse for? (SMEs, Exporters, Logistics leads)
  ├── <Opportunity />    ← Market opportunity statistics
  ├── <Team />           ← Team member cards
  ├── <CTA />            ← "Join the Pilot" call-to-action section
  └── <Footer />         ← Site footer with links
```

---

### 2. Login Page (`/login`)

The **sign-in form** for existing users.

- Email + password fields
- "Remember me" checkbox
- On success → redirects to `/home`
- On failure → shows inline error message

---

### 3. SignUp Page (`/signup`)

The **registration form** for new users.

- Full name, email, password, confirm password fields
- Validates password match
- On success → auto-logs in and redirects to `/home`
- On failure (email taken) → shows error

---

### 4. Home / Social Feed (`/home`)

The **main landing page after login**. Think of it as a LinkedIn-style trade news feed.

```
<Home>
  ├── <SideNav />              ← Left vertical navigation sidebar
  └── Page Content
        ├── <DashHeader />     ← Top bar with logo, nav links, search, profile
        └── Grid Layout
              ├── <DashSidebar />        ← Left: user profile card + category filters
              ├── Main Feed
              │     ├── <DashComposer />    ← Post composer (like LinkedIn)
              │     ├── <FeedArticle />     ← Trade article card #1 (Basmati Rice surplus)
              │     └── <FeedArticle />     ← Trade article card #2 (India→Vietnam corridor)
              └── <DashRightSidebar />   ← Right: corridor alerts + trending exports
```

**Feed articles include:**
- Trade insight title & description
- Category tag (Agriculture, Logistics, etc.)
- Trend badges (+15%, -2 Days, etc.)
- Voting and comments
- Action buttons (Simulate, Route, Verify SECV)

---

### 5. Dashboard (`/dashboard`)

The **analytics command center** — gives a holistic view of trade performance.

```
<Dashboard>
  ├── <SideNav />              ← Left sidebar (shared)
  └── Page Content
        ├── Top Navbar         ← Logo + nav links + search + user profile
        └── <DBStatCards />    ← 4 KPI cards:
              │                   • Total Inventory Managed (12,450 MT)
              │                   • Avg. SECV Score (84.2 - High)
              │                   • Active Surplus Risk (420 MT)
              │                   • Projected Revenue Opportunity ($2.45M)
              │
              ├── Middle Row:
              │     ├── <DBForecastChart />   ← Multi-line demand forecast chart
              │     ├── <DBCorridorPerf />    ← Horizontal bar chart by corridor
              │     └── <DBCompliance />      ← Compliance ring chart
              │
              └── Bottom Row:
                    ├── <DBDigitalTwin />     ← Mini Digital Twin snapshot
                    └── <DBNextActions />     ← AI-powered recommended actions list
```

---

### 6. Command Centre (`/command-centre`)

The **live trade operations hub** — real-time monitoring of trade corridors.

```
<CommandCentre>
  ├── <SideNav />
  └── Page Content
        ├── Top Navbar (with corridor search)
        ├── <CmdStatCards />          ← Live stats: Active Corridors, Volume, Alerts
        ├── Main Row:
        │     ├── <CmdCorridorMap />  ← Interactive SVG map showing city-to-city trade routes
        │     │     (New York → London → Dubai → Lagos)
        │     └── <CmdLivePulse />   ← Scrolling live activity feed
        └── Bottom Row:
              ├── <CmdForecast />    ← Corridor-level forecast chart
              └── <CmdLeaderboard /> ← Top performing corridors ranked
```

---

### 7. Digital Twin (`/digital-twin`)

The **scenario simulation engine** — model what-if trade scenarios on a 3D globe.

```
<DigitalTwin>
  ├── <SideNav />
  └── Page Content
        ├── Top Navbar (global corridor search)
        ├── Main Row:
        │     ├── <DTMap />              ← SVG globe showing:
        │     │     • Continent shapes    - Trade route arcs (dashed)
        │     │     • City dots (London, Dubai, Lagos, Mombasa, New York)
        │     │     • Floating Port Card (Port of Rotterdam stats)
        │     │     • Corridor Alert (Red Sea - HIGH RISK, +48h delay)
        │     └── Sidebar:
        │           ├── <DTLiveMetrics />      ← Real-time port/corridor metrics
        │           └── <DTScenarioRecs />     ← AI-suggested alternative scenarios
        └── <DTSliders />           ← Parameter controls:
              • Risk Tolerance
              • Cargo Volume
              • Transit Time Priority
              • Cost Optimization Weight
```

---

### 8. Surplus Detection (`/surplus-detection`)

The **AI surplus engine** — identifies overstock and recommends export routes.

```
<SurplusDetection>
  ├── <SideNav />
  └── Page Content
        ├── Top Navbar (inventory search)
        ├── <SDStatCards />         ← KPI cards: total surplus, flagged items, revenue at risk
        ├── Middle Row:
        │     ├── <SDInventoryTable />   ← Full inventory table with columns:
        │     │     • Product Name (with emoji icon)
        │     │     • SME Source
        │     │     • Inventory Level (visual progress bar)
        │     │     • Predicted Surplus % 
        │     │     • SECV Readiness (High/Med/Low with dot indicator)
        │     │     • Recommended Action (Route to UAE, Verify for US, etc.)
        │     └── <SDRightPanels />  ← Market demand charts + pricing panels
        └── <SDBottomPanels />       ← Route analysis + risk assessment panels
```

**Sample inventory data tracked:**

| Product          | SME Source        | Surplus | SECV    | Action          |
|------------------|-------------------|---------|---------|-----------------|
| Basmati Rice     | AgroPunjab Coop   | +24%    | High 92 | Route to UAE    |
| Alphonso Mangoes | Ratnagiri Exports | +45%    | Med 65  | Verify for US   |
| Cotton Textiles  | Tirupur Mills     | +12%    | High 88 | Explore EU      |
| Generic Pharma   | MedLife Solutions | +5%     | High 95 | Hold Stock      |
| Spices (Chili)   | Guntur Trading    | +18%    | Low 42  | Route to Vietnam|

---

## 🧩 Component Architecture

```
                          ┌───────────────┐
                          │   App.jsx     │
                          │  (AuthProvider+│
                          │   BrowserRouter│
                          │   + Routes)   │
                          └───────┬───────┘
                                  │
          ┌───────────────────────┼────────────────────────┐
          │                       │                        │
    ┌─────▼──────┐        ┌───────▼──────┐       ┌────────▼───────┐
    │ LandingPage│        │   Login /    │       │ Authenticated  │
    │  (Public)  │        │   SignUp     │       │ Pages (App)    │
    └─────┬──────┘        └──────────────┘       └────────┬───────┘
          │                                               │
    ┌─────┴──────┐                          ┌────────────┼──────────────┐
    │ Sections:  │                          │            │              │
    │ Navbar     │               ┌──────────▼──┐  ┌──────▼──┐  ┌──────▼──┐
    │ Hero       │               │    Home     │  │Dashboard│  │Command  │
    │ ValueChain │               │  (Feed)     │  │         │  │Centre   │
    │ Audience   │               └──────┬──────┘  └────┬────┘  └────┬────┘
    │ Opportunity│                      │               │            │
    │ Team       │               ┌──────┴──────┐        │        ┌───┴───┐
    │ CTA        │               │  dashboard/ │    dash/        command/
    │ Footer     │               │  components │  components   components
    └────────────┘               │  SideNav    │
                                 │  DashHeader │
                                 │  DashSidebar│
                                 │  FeedArticle│
                                 └─────────────┘
                          (SideNav is shared across ALL app pages)
```

---

## 🧭 Navigation System

TradePulse uses **two layers of navigation** inside the authenticated app:

### Layer 1 — Vertical SideNav (Left Sidebar)
Always visible on all app pages (`/home`, `/dashboard`, etc.)

```
┌─────────────────┐
│  🔺 TradePulse  │  ← Logo (links to /)
│  Global Command │
├─────────────────┤
│ 🏠 Home         │  → /home
│ 📊 Dashboard    │  → /dashboard
│ 🎖 Command Ctr  │  → /command-centre
│ 🔷 Digital Twin │  → /digital-twin
│ 📦 Surplus Det. │  → /surplus-detection
│ 🛣 Corridor Intel│  → # (coming soon)
│ 🚚 Logistics    │  → # (coming soon)
│ ✅ Compliance   │  → # (coming soon)
├─────────────────┤
│ System          │
│ 📈 Reports      │  → # (coming soon)
│ ⚙ Settings     │  → # (coming soon)
├─────────────────┤
│ 🚪 Logout       │  → calls logout()
└─────────────────┘
```

### Layer 2 — Horizontal Top Navbar (Page-level)
Inside Dashboard, Command Centre, Digital Twin, and Surplus Detection pages:

```
[TradePulse Logo]  [Home] [Dashboard] [Community] [SECV] [Digital Twin] [Surplus Detection]    [Search]  [User]
                    ↑
             Active link highlighted
```

---

## 🔄 Routing Flow

```mermaid
flowchart TD
    A([User opens browser]) --> B[/  Landing Page]
    B --> C{User action?}
    C -->|Clicks Login| D[/login  Login Page]
    C -->|Clicks Sign Up| E[/signup  SignUp Page]
    
    D -->|Valid credentials| F[/home  Home Feed]
    D -->|Invalid| D
    
    E -->|New registration| F
    E -->|Email taken| E
    
    F -->|SideNav: Dashboard| G[/dashboard  Dashboard]
    F -->|SideNav: Command Centre| H[/command-centre  Command Centre]
    F -->|SideNav: Digital Twin| I[/digital-twin  Digital Twin]
    F -->|SideNav: Surplus Detection| J[/surplus-detection  Surplus Detection]
    
    G --> F
    G --> H
    G --> I
    G --> J
    
    H --> F
    I --> F
    J --> F
    
    F -->|Logout| B
    G -->|Logout| B
    H -->|Logout| B
    I -->|Logout| B
    J -->|Logout| B
```

---

## 📊 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────┐
│                     APP SHELL                           │
│                                                         │
│   ┌───────────────────────────────────────────────┐     │
│   │              AuthContext (React Context)       │     │
│   │                                               │     │
│   │  localStorage ←→ user state ←→ all components │     │
│   └───────────────────────────────────────────────┘     │
│                                                         │
│   ┌── React Router ────────────────────────────────┐    │
│   │  URL path → renders matching <Page /> component│    │
│   └────────────────────────────────────────────────┘    │
│                                                         │
│   ┌── Pages ────────────────────────────────────── ┐    │
│   │                                               │    │
│   │  Page receives: no props (self-contained)      │    │
│   │  Page renders: Layout + child components       │    │
│   │  Components receive: hardcoded demo data       │    │
│   │  (future: will come from an API/backend)       │    │
│   └────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

**Current data model:** All trade data (surplus percentages, inventory levels, corridor info, SECV scores) is **hardcoded/static demo data** inside the components. In a production app, this would be fetched from a real API.

---

## 💡 Key Concepts Explained

### What is SECV?
**Supplier Export Capability Verification** — a score (0–100) that measures how ready a supplier/SME is to export. Higher scores mean faster regulatory clearance.

- **High (80–100)**: Ready to export with minimal checks
- **Medium (50–79)**: Needs some verification steps
- **Low (0–49)**: Cannot export until compliance issues are resolved

### What is a Trade Corridor?
A **trade corridor** is a specific route between two or more countries/cities used for exporting goods. For example:
- India → UAE (Dubai) — for agriculture
- India → Vietnam (HCMC) — for spices
- London → Lagos — for manufacturing

TradePulse scores these corridors based on demand, shipping time, and compliance difficulty.

### What is the Digital Twin?
A **digital twin** is a virtual model of a real-world system. In TradePulse, the Digital Twin Simulator lets users:
1. Adjust parameters (risk tolerance, cargo volume, transit priority)
2. See simulated outcomes on the globe map
3. Get AI recommendations for alternative routes

### What is Surplus Detection?
The **Surplus Detection Engine** uses AI to:
1. Monitor inventory levels across all registered SMEs
2. Predict when stock will exceed demand (surplus)
3. Automatically suggest export routes to sell the surplus

---

## 📌 Quick Reference — All Routes

| Route               | Page              | Auth Required |
|---------------------|-------------------|---------------|
| `/`                 | LandingPage       | ❌ No         |
| `/login`            | Login             | ❌ No         |
| `/signup`           | SignUp            | ❌ No         |
| `/home`             | Home (Feed)       | ✅ Yes*       |
| `/dashboard`        | Dashboard         | ✅ Yes*       |
| `/command-centre`   | Command Centre    | ✅ Yes*       |
| `/digital-twin`     | Digital Twin      | ✅ Yes*       |
| `/surplus-detection`| Surplus Detection | ✅ Yes*       |

> *Auth is tracked via context but routing guards are not enforced yet — any user can access these URLs directly. This is a planned improvement.

---

## 🎨 Design System

TradePulse uses a **dark-mode first** design with a consistent color palette defined in `src/index.css`:

- **Primary accent**: `#64B6AC` (teal/seafoam)
- **Background dark**: `#0f1924` ~ `#1a2535`
- **Text primary**: `#e2e8f0`
- **Text muted**: `#94a3b8`
- **Success green**: `#22c55e`
- **Warning orange**: `#f97316`
- **Alert red**: `#ef4444`
- **Typography**: Inter (body), Space Grotesk (headings)

---

## 📞 Support & Contribution

This is a frontend-only prototype. Future development plans include:
- Real API integration for live trade data
- Route authentication guards
- Real-time WebSocket updates for the live pulse feed
- Backend SECV verification engine
- Full Community section

---

*Built with ❤️ by the TradePulse team.*
