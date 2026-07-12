Weather App

A simple web app that lets you look up the current weather for any city using the OpenWeatherMap API.

Features


Search for current weather by city name
Displays city name, temperature (°C), and weather description
Shows an error message when a city isn't found
Clean, dark-themed responsive UI


Project Structure

.
├── index.html      # App markup
├── styles.css      # Styling
└── script.js       # Weather-fetching logic

Getting Started


Clone or download this repository.
Open index.html directly in your browser (no build step required).
Enter a city name and click Get Weather.


Configuration

This app uses the OpenWeatherMap API. The script.js file currently contains a hardcoded API key:

jsconst API_KEY = "6c09c8797c2471f1228c6bbce31e613e";

⚠️ Security note: Committing API keys directly in client-side code is not safe for public or production projects — anyone viewing the page source can see and reuse the key. Before publishing this repo or deploying it publicly, you should:


Revoke/regenerate the exposed key.
Get your own free API key from OpenWeatherMap.
Avoid committing keys to version control (e.g., use a .env file with a build tool, or a small backend proxy that keeps the key server-side).


How It Works


The user types a city name and clicks Get Weather.
fetchWeatherInfo() calls the OpenWeatherMap /weather endpoint with the city name.
If the response is successful, displayWeatherData() updates the DOM with the city, temperature, and description.
If the city isn't found or the request fails, an error message is shown instead.


Tech Stack


HTML5
CSS3
Vanilla JavaScript (Fetch API)


License

Feel free to use and modify this project for personal or educational purposes.
