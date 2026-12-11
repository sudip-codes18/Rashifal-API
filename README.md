# RashiFal API 🌌

A simple and fast Node.js + Express API to fetch daily horoscopes (Rashifal). 

## 🚀 Live Demo
The API is deployed and live on Vercel. You can test it directly in your browser:
👉 **[https://rashifal-api-flax.vercel.app/api/rashifal](https://rashifal-api-flax.vercel.app/api/rashifal)**

## 🛠️ Tech Stack
*   **Node.js** - JavaScript runtime environment
*   **Express.js** - Backend web framework
*   **Vercel** - Cloud hosting platform

## 📡 API Endpoints

### Get Rashifal
Returns the horoscope data.

*   **URL:** `/api/rashifal`
*   **Method:** `GET`
*   **Success Response:** `200 OK`

**Example Request (React / Fetch):**
```javascript
fetch('https://rashifal-api-flax.vercel.app/api/rashifal')
  .then(response => response.json())
  .then(data => console.log(data));
