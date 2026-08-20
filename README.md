# Weather App

> A clean, modern weather application built with **React 19 + Vite** and the **OpenWeatherMap API**.

![Weather App Loading Preview](./src/assets/preview-1.jpg)
![Weather App Preview](./src/assets/preview-2.jpg)

[Live Demo](https://sm-weather-app.vercel.app) | [Report Bug](https://github.com/suboimaurice/weather-app/issues)

The main goal of this project is to learn and document core frontend concepts while building a real, usable application.

---

## Features

- **Geolocation Weather:** Automatic local weather updates using the Browser Geolocation API.
- **City Search:** Look up current weather for any city worldwide.
- **5-Day Forecast:** Detailed upcoming weather predictions.
- **Key Metrics:** Real-time visibility on temperature, feels-like temperature, humidity, and wind speed.
- **Dynamic Visuals:** Official OpenWeather weather icons with a dark mode aesthetic.
- **Smooth UX:** Custom loading skeletons, smooth animations, and a mobile-first responsive layout.

## Tech Stack

- **Framework:** React 19
- **Build Tool:** Vite
- **API:** [OpenWeatherMap API](https://openweathermap.org/api)
- **Icons:** React Icons
- **Styling:** Custom Modular CSS (No external UI frameworks)

---

## Getting Started

### Prerequisites

Ensure you have **Node.js** (v18 or higher) installed on your machine.

### 1. Clone the repository

```bash
git clone https://github.com/suboimaurice/weather-app.git
cd weather-app
```

### 2. Install dependencies

```bash
npm install
```
### 3. Configure Environment Variables

Create a `.env` file in the root directory and add your OpenWeatherMap API key ([Get a free API key here](https://openweathermap.org/api)):

```env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

### 4. Run the development server

```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```text
src/
├── components/
│   ├── SearchBar.jsx
│   ├── CurrentWeather.jsx
│   ├── Forecast.jsx
│   └── Loading.jsx
├── services/
│   └── weatherService.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the local development server |
| `npm run build` | Bundles the app for production output in `/dist` |
| `npm run preview` | Previews the local production build |

---

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com) and import your repository.
3. Add the Environment Variable:
   - **Name:** `VITE_OPENWEATHER_API_KEY`
   - **Value:** *Your OpenWeatherMap API Key*
4. Click **Deploy**.

### Render

1. Create a new **Static Site** on [Render](https://render.com).
2. Connect your GitHub repository.
3. Configure settings:
   - **Build Command:** `npm run build`
   - **Publish Directory:** `dist`
4. Add the `VITE_OPENWEATHER_API_KEY` environment variable.
5. Click **Deploy**.

---

## Learning Goals

This project was built step-by-step to practice:

- React 19 project scaffolding with Vite
- Managing UI state and lifecycle methods using `useState` and `useEffect`
- Integration with browser Web APIs (Geolocation API)
- Asynchronous API data fetching and service layer separation
- Managing sensitive keys using Vite environment variables
- Handling loading UI patterns and error boundaries
- Responsive CSS architectures without preprocessors

---

## License

This project is licensed under the [MIT License](LICENSE).
