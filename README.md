# AniQuest

**AniQuest** is a modern, responsive web application designed for anime enthusiasts to discover, search, and manage their favorite anime titles. Built with performance and user experience in mind, it leverages the Jikan API to provide extensive data on anime series.

## Features

-   **Anime Discovery:** Browse a vast collection of anime titles with infinite scrolling support.
-   **Smart Search:** Real-time search functionality with debouncing to minimize API requests.
-   **Advanced Filtering:** Filter results by detailed genres, status (Airing, Completed, Upcoming), and content rating.
-   **Favorites Management:** Easily add or remove anime from your personal favorites list. Your favorites are persisted locally, ensuring they are saved across sessions.
-   **Detailed Information:** View comprehensive details for each anime, including synopsis, score, episodes, and more.
-   **Responsive Design:** Fully optimized for desktop, tablet, and mobile devices allowing for a seamless experience anywhere.
-   **Performance Optimized:** Utilizes virtualized lists (`react-window`) to handle large datasets efficiently.

## Tech Stack

AniQuest is built using a modern, robust technology stack:

-   **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
-   **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) with persistence
-   **Data Fetching:** [TanStack Query](https://tanstack.com/query/latest) (React Query)
-   **UI Components:** Custom components built with `react-window` for virtualization and `lucide-react` for icons.
-   **Testing:** Jest and React Testing Library

## Project Structure

-   `src/app`: Next.js App Router pages and layouts.
-   `src/components`: Shared UI components.
-   `src/features`: Feature-based modules (e.g., `anime`, `search`, `favorites`) containing components, hooks, and store logic.
-   `src/lib`: Utility functions and API clients.
-   `src/types`: Global TypeScript type definitions.

## Getting Started

Follow these instructions to set up the project locally on your machine.

### Prerequisites
-   **Node.js**: Ensure you have Node.js installed (v18 or higher recommended).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Sittravell/AniQuest.git
    cd AniQuest
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Application

1.  **Start the development server:**
    ```bash
    npm run dev
    ```

2.  **Open the application:**
    Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running Tests

To ensure everything is working correctly:

```bash
npm test
```

## Architecture & Analysis

This section outlines the architectural decisions, system analysis, and known limitations of the application.

### 1. Architecture Overview

AniQuest is built on **Next.js 16 (App Router)** using a feature-based architecture to ensure scalability and maintainability.

**Key Patterns:**
-   **Feature-Based Structure**: Code is organized by domain features (e.g., `src/features/anime`, `src/features/search`) rather than technical layers. This keeps related logic (components, hooks, stores) collocated.
-   **Container/Presentational Pattern**: Logic and data fetching are separated from UI rendering.
    -   *Container*: Handles data fetching, state updates, and business logic.
    -   *View*: Pure functional components responsible only for rendering UI.
-   **State Management**: **Zustand** is used for global client state due to its minimal boilerplate.
-   **Data Fetching**: **TanStack Query** manages server state, providing caching and background updates.

### 2. Performance Strategy

**Bundle Analysis:**
-   **Status**: Excellent (~347 KB Compressed).
-   **Optimization**: Routes are code-split, and core logic is lightweight (~24KB).

**Virtualization:**
-   **Decision**: We use `react-window` for the main anime list.
-   **Reasoning**: Rendering thousands of DOM nodes for an infinite scroll list degrades performance. Virtualization only renders items in the viewport.
-   **Trade-off**: Content not currently rendered is invisible to simple crawlers and "Find in Page".

### 3. Deep Dive: Root Cause Analysis

**Infinite Scroll 429 Errors:**
-   *Problem*: Searching caused immediate 429 errors.
-   *Root Cause*: A render-loop trigger combined with a small page size (10 items) caused immediate fetching of subsequent pages.
-   *Resolution*: Increased page size to 25 and moved fetch triggers to `onItemsRendered` to control API calls.

**Cumulative Layout Shift (CLS):**
-   *Problem*: Layout shift score of 0.13 during search.
-   *Root Cause*: The "compact header" animation started after the 500ms debounce window, causing the browser to penalize the movement.
-   *Resolution*: Trigger UI compaction immediately on input focus/interaction to ensure animation starts within the "grace period".

### 4. SEO Analysis

**Current Status**: Low to Moderate.
-   **Client-Side Fetching**: Details are fetched client-side, initially showing skeletons to bots.
-   **Virtualization**: Bots only see the first few items of the list.
-   **Trade-off**: User Experience (Performance) was prioritized over complex Server-Side Rendering (SSR) for this iteration. Future improvements include moving data fetching to Server Components.

### 5. Security & Stability

-   **Improvements**: Security headers (CSP, HSTS) and source maps for staging are recommended for production deployment.

### 6. Known Limitations

-   **Browser "Find"**: Does not work for items outside the current viewport in the virtualized list.
-   **Deep Linking**: Preserving complex filter states in the URL is currently partial.

## Future Improvements

-   **Favorites Persistence Refactor**: The current `useFavoritesStore` uses a manual storage service. We plan to refactor this to use **Zustand's `persist` middleware**, unifying the persistence strategy with the Search feature and reducing boilerplate code.
-   **Server-Side Rendering (SSR)**: Move data fetching to Server Components to improve SEO content visibility and initial page load performance.
-   **Security Headers**: Implement CSP and HSTS for production deployment.


---
