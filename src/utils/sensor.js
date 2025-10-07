// src/utils/sensor.js
export function generateSimulatedSensorData() {
  const temperature = Math.floor(Math.random() * 15 + 15); // 15–30°C
  const humidity = Math.floor(Math.random() * 50 + 30); // 30–80%
  const gps = "6.5244° N, 3.3792° E"; // Example GPS (Lagos)

  return {
    temperature,
    humidity,
    gps,
  };
}
