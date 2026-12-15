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

*how to fetch the api stepwise step as down in this ⬇️⬇️*

step -1: make memory by using usestate & useeffect 
step 2: use that state like import {usestate , useeffect} from 'react'
*_now all stepwise step just copy the code below _*

### Step 1: Import useState and useEffect

```jsx
import { useState, useEffect } from 'react';

function App() {
  const [data, setdata] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    fetch("https://rashifal-api-flax.vercel.app/api/rashifal")
      .then((response) => response.json())
      .then((data) => {
        setdata(data);
        setloading(false);
      });
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <h1>Rashifal Data</h1>

      {data.map((user) => (
        <div key={user.id}>
          <h1>{user.zodiac}</h1>
          <p>{user.prediction}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
```
