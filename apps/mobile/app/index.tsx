import React from "react";
import { SafeAreaView, Text, View, StyleSheet, StatusBar } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        <Text style={styles.title}>Monorepo Mobile</Text>
        <Text style={styles.subtitle}>Expo + React Native</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0b1220" },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  title: { color: "#e2e8f0", fontSize: 28, fontWeight: "800" },
  subtitle: { color: "#94a3b8", marginTop: 8 }
});

