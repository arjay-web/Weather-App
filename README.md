# Weather App

A simple weather application built with Vanilla JavaScript that fetches real-time weather data, displays dynamic UI updates, and enhances user experience with GIFs, icons, and skeleton loading states.

---

## Features

- Search weather by location
- Real-time weather data using Visual Crossing API
- Dynamic weather display (temperature, humidity, wind, UV index)
- Weather condition icons using Tabler Icons
- GIF integration for weather conditions (Giphy API)
- Skeleton loading UI while fetching data
- Error handling for API failures and invalid locations
- Fully dynamic DOM rendering (no static weather UI)

---

## What I Learned

### API Integration

- How to fetch data from a public API (Visual Crossing Weather API)
- Using `async/await` for asynchronous requests
- Handling HTTP response statuses like `400`, `401`, `429`
- Cleaning and structuring API data before rendering

---

### Error Handling

- Using `try/catch` for managing API errors
- Throwing custom error messages based on API responses
- Separating error logic from UI rendering
- Improving user experience with meaningful error messages

---

### DOM Manipulation

- Creating and updating elements dynamically using JavaScript
- Building a fully dynamic UI without static rendering
- Structuring UI rendering functions (`renderWeather`, `renderError`, `renderLoading`)

---

### Skeleton Loading UI

- Implementing loading states while waiting for API responses
- Replacing UI states (loading → success → error)
- Improving perceived performance using skeleton loaders

---

### GIF Integration

- Integrating Giphy API to display weather-related GIFs
- Mapping weather conditions to relevant GIF search queries
- Enhancing UI with dynamic media content

---

### Icon System

- Using Tabler Icons for weather representation
- Mapping API weather conditions to icon classes
- Improving visual feedback for different weather states

---

### Code Organization

- Separating logic into modules (`api.js`, `dom.js`, etc.)
- Applying separation of concerns
- Improving code readability and maintainability

---

## App Flow
