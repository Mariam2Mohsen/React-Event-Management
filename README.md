# AuraEvents — Premium Event Management Platform

AuraEvents is a high-end, responsive, and visually stunning Event Management Platform built with React. Crafted using modern glassmorphic aesthetics, fluid HSL space dark styling, and micro-animations, the platform delivers a premium, app-like user experience.

Users can seamlessly explore upcoming events, view granular details, and register (simulated via reactive toast alerts). Organizers gain access to an administrative dashboard equipped with comprehensive, validated CRUD forms, visual summary statistics, and interactive warning modals.

---

## 🌟 Key Features

### 1. **Explore Events (Home Page)**
- ** Frosted Grid Layout**: Display card views showing event titles, high-resolution thumbnail images, category tags, locations, and localized dates.
- **🔍 Intelligent Live Search**: Instantly query across event titles, venues, and descriptions.
- **🏷️ Category Filtering**: Smooth category selection via a stylized dropdown dropdown filter.
- **📦 Clean Empty States**: High-quality SVG indicators for no results.

### 2. **Detailed Views (`/events/:id`)**
- **🖼️ Sleek Banners**: Immersive event banners with bottom gradients.
- **📅 Detailed Meta Grid**: Structured info badges for Date, Time, Venue, and Organizer.
- **🎟️ Instant Registration**: Single-click "Register Now" action triggering success toast notifications with animation.

### 3. **Organizer Dashboard (`/dashboard`)**
- **📊 Total Metrics Tracker**: Real-time ticker counting currently active event listings.
- **✏️ Interactive CRUD Operations**: Add new events or pre-fill existing events for editing in-place.
- **🛡️ Custom Modal Confirmation**: High-end validation modals for deletion of events to prevent accidental loss.
- **📋 Input Validation**: Robust client-side validation logic verifying dates (future/present only), title lengths, custom URL checks, and required text.

### 4. **Persistence & Styling**
- **💾 Local Storage wrapper**: Data survives browser reloads completely.
- **📱 Fully Responsive**: Fluid layouts from mobile viewports to wide displays without horizontal scrolling.

---

## 📁 Project Architecture

```text
src/
├── components/
│   ├── EventCard.jsx      <!-- Frosted card: title, date, short description -->
│   ├── EventForm.jsx      <!-- Controlled form with client-side field validation -->
│   └── Navbar.jsx         <!-- Frosted navigation bar with active styling link routes -->
├── pages/
│   ├── Home.jsx           <!-- / - Searchable & filterable responsive grid -->
│   ├── EventDetails.jsx   <!-- /events/:id - Granular event stats & registration -->
│   └── Dashboard.jsx      <!-- /dashboard - Administrative CRUD panel -->
├── services/
│   └── storage.js         <!-- LocalStorage wrapper & mock data auto-populator -->
├── App.jsx                <!-- Central router structure & state mutators -->
├── index.css              <!-- Custom glassmorphic styling system & utility vars -->
└── main.jsx               <!-- React strict mode bootstrapper entry point -->
```

---

## 🛠️ Getting Started & Installation

Follow these steps to run the application locally on your computer.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 1. Clone & Navigate
Navigate to your workspace directory:
```bash
cd "React Event Management"
```

### 2. Install Dependencies
Install Vite template files and additional libraries (`react-router-dom`, `react-toastify`, and `lucide-react`):
```bash
npm install
```

### 3. Start Development Server
Launch the development server:
```bash
npm run dev
```
Open the provided local address (typically `http://localhost:5173`) in your browser.

### 4. Build for Production
To bundle the asset files for direct static deployment:
```bash
npm run build
```
This generates a optimized `/dist` folder deployable to Vercel, Netlify, or GitHub Pages.
