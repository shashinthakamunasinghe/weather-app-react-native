import React, { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text } from "react-native";
import CityPicker from "../components/CityPicker";
import WeatherDetails from "../components/WeatherDetails";
import { CITIES } from "../utils/constants";
import { WeatherData } from "../utils/types";

export default function WeatherScreen() {
  const [city, setCity] = useState<string>("Colombo");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    fetchWeather();
  }, [city]);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const { lat, lon } = CITIES[city];

      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=sunrise,sunset&timezone=Asia/Colombo`
      );

      const data = await res.json();

      setWeather({
        temperature: data.current_weather.temperature,
        windspeed: data.current_weather.windspeed,
        weathercode: data.current_weather.weathercode,
        sunrise: data.daily.sunrise[0],
        sunset: data.daily.sunset[0],
      });
    } catch (error) {
      console.log("Failed to fetch weather", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={styles.contentContainer}
    >
      <Text style={styles.title}>Sri Lanka Weather App</Text>
      <CityPicker city={city} setCity={setCity} />
      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" style={styles.loader} />
      ) : (
        <WeatherDetails weather={weather} city={city} />
      )}
      <Text style={styles.footer}>Powered by Open-Meteo API</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: {
    backgroundColor: "#D6E9F5",
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "bold",
    color: "#1565C0",
  },
  loader: {
    marginTop: 40,
  },
  footer: {
    textAlign: "center",
    marginTop: 30,
    color: "#90A4AE",
    fontSize: 12,
  },
});
