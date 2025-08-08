import { useState, useEffect } from "react";

export default function TempDisplay() {
  const [tempF, setTempF] = useState(null);
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setError("Geolocation is not supported by this browser.");
      return;
    }

    let canceled = false;
    const ctrl = new AbortController();

    const onSuccess = async (position) => {
      const { latitude, longitude } = position.coords;

      const apiKey = import.meta.env.VITE_OPEN_WEATHER_API_KEY;
      if (!apiKey) {
        setError("Missing OpenWeather API key.");
        return;
      }

      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=imperial`;

      try {
        const response = await fetch(url, { signal: ctrl.signal });
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        if (canceled) return;

        const temp = data.main?.temp;
        setTempF(typeof temp === "number" ? Math.round(temp) : null);
        setCity(data.name ?? "");
      } catch (e) {
        if (e.name != "AbortError")
          setError(`Failed to fetch weather data: ${e.message}`);
      }
    };

    const onError = (err) => setError(`Geolocation error: ${err.message}`);

    navigator.geolocation.getCurrentPosition(onSuccess, onError, {
      timeout: 8000, // 8 seconds
      maximumAge: 5 * 60 * 1000, // 5 minutes
    });

    return () => {
      canceled = true;
      ctrl.abort();
    };
  }, []);

  return (
    <div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      {tempF !== null ? (
        <div className="flex items-start gap-2">
          <span className="text-6xl md:text-7xl font-extrabold tracking-tight">
            {tempF}
          </span>
          <span className="text-3xl md:text-4xl font-extrabold leading-[1.2]">
            °
          </span>
        </div>
      ) : !error ? (
        <p className="text-emerald-900/60">Loading…</p>
      ) : null}
    </div>
  );
}
