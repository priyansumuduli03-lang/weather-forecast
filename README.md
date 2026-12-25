# 🌦️ Weather Forecast

A full-stack Weather Forecast application that lets users search for a city and view current weather conditions and a multi-day forecast.

## 🚀 Live Demo

- **Frontend:** https://weather-forecast-pearl-mu.vercel.app
- **Backend API:** https://weather-forecast-bj40.onrender.com
- **API Health Check:** https://weather-forecast-bj40.onrender.com/api/health

## ✨ Features

- Search weather by city name
- View current weather conditions
- View multi-day forecast information
- Temperature and feels-like temperature
- Humidity, wind speed, and weather description
- React frontend connected to the backend using Axios
- Production deployment with Vercel and Render

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- Axios
- dotenv
- CORS

### Weather Data
- OpenWeather API

### Deployment & Version Control
- Vercel
- Render
- GitHub

## 📁 Project Structure

```text
weather-forecast/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── services/
│   │   │   └── weatherService.js
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── package.json
│   └── server.js
└── README.md
```

> The exact folder contents may vary as the project evolves.

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/priyansumuduli03-lang/weather-forecast.git
cd weather-forecast
```

### 2. Install and run the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
NODE_ENV=development
OPENWEATHER_API_KEY=your_openweather_api_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

The API should run at `http://localhost:5000`.

### 3. Install and run the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api/weather
```

Start the frontend:

```bash
npm run dev
```

Open the local Vite URL shown in your terminal, usually `http://localhost:5173`.

## 🔗 API Endpoints

### Current Weather

```http
GET /api/weather?city=Bhubaneswar
```

### Forecast

```http
GET /api/weather/forecast?city=Bhubaneswar
```

### Health Check

```http
GET /api/health
```

## 🔐 Environment Variables

| Variable | Used In | Description |
|---|---|---|
| `OPENWEATHER_API_KEY` | Backend | API key used to fetch weather data |
| `PORT` | Backend | Port for the Express server |
| `NODE_ENV` | Backend | Runtime environment |
| `CLIENT_URL` | Backend | Frontend origin allowed by CORS |
| `VITE_API_URL` | Frontend | Backend current-weather API base URL |

**Security:** Never commit `.env` files or expose your OpenWeather API key in frontend code. Store secrets in local environment files and Render environment variables.

## 📦 Build Frontend

```bash
cd client
npm run build
```

Vite generates the production build in `client/dist`.

## 👨‍💻 Author

**Priyansu Muduli**

- GitHub: https://github.com/priyansumuduli03-lang

---

If you find a bug or have an idea for an improvement, feel free to open an issue or submit a pull request.
