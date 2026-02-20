## Weather Application Using React

This is a production-ready weather dashboard built with **React (Vite)**. It supports:

- **Current weather** by city
- **Historical weather** with hourly temperature charts
- **Advanced panel** that surfaces the full JSON responses from the Weather API
- **Auto-refresh**, **debounced search**, and **dark/light mode**

The app uses **OpenWeatherMap** as the backing API and is structured for scalability and maintainability.

---

### Tech Stack

- **React (Vite)**
- **JavaScript (ES6+)**
- **Axios** for API calls
- **React Router** for routing
- **TailwindCSS** for styling
- **Recharts** for charts
- **Environment variables** via Vite (`import.meta.env`)

---

### Project Structure

```text
src/
  api/        # Axios client and low-level API utilities
  components/ # Reusable, presentational and layout components
  pages/      # Route-level screens (Current & Historical pages)
  hooks/      # Custom React hooks (current & historical weather)
  context/    # React Context providers (theme + weather)
  services/   # Business logic and API orchestration
  utils/      # Pure helper functions (formatting, transforms)
  styles/     # Theme tokens and style configuration helpers
  routes/     # Route configuration for React Router
```

Each folder is also documented via comments in its main files (e.g. `WeatherService`, contexts, hooks) to clarify responsibilities.

---

### Setup Instructions

1. **Install dependencies**

   ```bash
   cd weather-app
   npm install
   ```

2. **Configure environment variables**

   - Create a `.env` file in the project root (next to `package.json`).
   - Add your OpenWeatherMap API key:

     ```bash
     VITE_WEATHER_API_KEY=3bff328b9550a8a03dc9a3317ed6a73e
     ```

   - The app reads it using `import.meta.env.VITE_WEATHER_API_KEY` inside `src/api/client.js`.  
     The key is **never hardcoded** directly in the source code.

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Vite will print a local URL (typically `http://localhost:5173`) where you can access the app.

4. **Build for production**

   ```bash
   npm run build
   npm run preview
   ```

---

### Features Overview

- **Current Weather (`/`)**
  - Search by city name (debounced input)
  - Shows:
    - Temperature and feels-like
    - Min / max temperature
    - Condition summary and icon
    - Humidity, wind, pressure
    - Sunrise / sunset with local timezone
  - **Auto-refresh every 5 minutes**
  - Advanced panel with **full JSON** for the current weather response

- **Historical Weather (`/history`)**
  - Date picker (`<input type="date">`)
  - Fetches historical data using OpenWeatherMap **One Call timemachine** endpoint
  - Hourly temperature **trend chart** using Recharts
  - Advanced panel with **raw historical API payload**

- **User Experience**
  - Fully **responsive** layout
  - **Loading** and **error** states on each page
  - Clean, modern UI with TailwindCSS
  - **Dark/light mode** toggle stored in `localStorage`
  - Global city & units state via React Context

---

### Architecture Notes

- **API Integration (`src/api` + `src/services`)**
  - `api/client.js` creates an Axios instance with:
    - Base URL: `https://api.openweathermap.org`
    - Request interceptor that injects `appid=VITE_WEATHER_API_KEY` into all calls.
  - `services/WeatherService.js` centralizes:
    - City geocoding (for historical queries)
    - Current weather by city
    - Historical weather by city & date (One Call timemachine)

- **State Management (`src/context`)**
  - `ThemeContext` manages `theme` (`light` / `dark`), syncs with `document.documentElement.classList` and `localStorage`.
  - `WeatherContext` stores `city` and `units` (`metric` / `imperial`) for the whole app.

- **Custom Hooks (`src/hooks`)**
  - `useWeather`:
    - Fetches current weather whenever `city` or `units` changes.
    - Auto-refreshes every 5 minutes.
    - Exposes `data`, `raw`, `loading`, `error`, `refresh`.
  - `useHistoryWeather`:
    - Fetches historical weather for the selected date.
    - Powers the history page chart and advanced JSON panel.

- **Routing (`src/routes/AppRoutes.jsx`)**
  - `/` → `CurrentWeatherPage`
  - `/history` → `HistoricalWeatherPage`
  - Fallback route redirects any unknown path back to `/`.

- **Styling (`src/index.css` + Tailwind)**
  - Tailwind configured via `tailwind.config.cjs` and `postcss.config.cjs`.
  - `index.css` imports Tailwind layers and defines small global utility classes (`card`, `fade-in`).

---

### Security Considerations

- The **API key is never hardcoded** in the source files.
- All requests pull the key from `import.meta.env.VITE_WEATHER_API_KEY`.
- `.env.example` is provided to show the expected variable name without bundling any real secret.

---

### Notes

- This project intentionally focuses on a clean, modular front-end architecture:
  - Easy to swap APIs by updating `api/client.js` and `WeatherService`.
  - Easy to add additional pages (e.g. forecasts) using the same patterns.

