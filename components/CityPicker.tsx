import { Picker } from "@react-native-picker/picker";
import React from "react";
import { Platform, StyleSheet, View } from "react-native";
import { CITIES } from "../utils/constants";

interface CityPickerProps {
  city: string;
  setCity: (city: string) => void;
}

export default function CityPicker({ city, setCity }: CityPickerProps) {
  return (
    <View style={styles.container}>
      <Picker
        selectedValue={city}
        onValueChange={(val) => setCity(val)}
        style={[styles.picker, Platform.OS === "web" && { outline: "none" }]}
        dropdownIconColor="#1565C0"
        itemStyle={styles.pickerItem}
      >
        {Object.keys(CITIES).map((c) => (
          <Picker.Item key={c} label={c} value={c} />
        ))}
      </Picker>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    overflow: "hidden",
    borderWidth: 0,
    paddingHorizontal: 8,
  },
  picker: {
    height: 56,
    color: "#424242",
    fontSize: 16,
    fontWeight: "500",
    borderWidth: 0,
    outlineStyle: "none",
  },
  pickerItem: {
    borderWidth: 0,
  },
});
