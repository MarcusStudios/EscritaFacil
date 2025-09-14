import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import Welcome from "./welcome"; // Ajuste o caminho conforme necessário

export default function Splash() {
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Timer de 5 segundos
    const timer = setTimeout(() => {
      setShowWelcome(true);
    }, 5000);

    // Cleanup do timer se o componente for desmontado
    return () => clearTimeout(timer);
  }, []);

  // Se passou 5 segundos, mostra a tela Welcome
  if (showWelcome) {
    return <Welcome />;
  }

  // Caso contrário, mostra a tela Splash
  return (
    <View style={styles.container}>
      <Text>Tela Splash!</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
