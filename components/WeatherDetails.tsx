import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { WEATHER_CODES } from "../utils/constants";
import { WeatherData } from "../utils/types";

interface WeatherDetailsProps {
  weather: WeatherData | null;
  city: string;
}

export default function WeatherDetails({ weather, city }: WeatherDetailsProps) {
  if (!weather) return null;

  const weatherInfo = WEATHER_CODES[weather.weathercode] || {
    icon: "❓",
    description: "Unknown",
  };

  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Weather in {city}</Text>
      <Text style={styles.icon}>{weatherInfo.icon}</Text>
      <Text style={styles.description}>{weatherInfo.description}</Text>

      <View style={styles.detailsContainer}>
        <Text style={styles.detailText}>
          Temperature: {weather.temperature}°C
        </Text>
        <Text style={styles.detailText}>Wind: {weather.windspeed} km/h</Text>
        <Text style={styles.detailText}>Sunrise: {weather.sunrise}</Text>
        <Text style={styles.detailText}>Sunset: {weather.sunset}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 25,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    marginTop: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#212121",
  },
  icon: {
    fontSize: 80,
    textAlign: "center",
    marginBottom: 10,
  },
  description: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 25,
    color: "#424242",
    fontWeight: "500",
  },
  detailsContainer: {
    gap: 8,
  },
  detailText: {
    fontSize: 16,
    textAlign: "center",
    color: "#616161",
  },
});
