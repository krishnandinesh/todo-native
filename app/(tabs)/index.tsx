import useTheme from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const { toggleDarkMode } = useTheme();
  return (
    <View style={styles.container}>
      <Text style={styles.content}>Hello World!!!</Text>
      <Text style={{ fontSize: 16, fontWeight: "normal", color: "white" }}>
        Hi there!!!
      </Text>

      <TouchableOpacity onPress={toggleDarkMode}>
        <Text style={{ color: "white" }}>Toggle dark mode</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
  },
  content: {
    fontSize: 20,
    fontWeight: "semibold",
    color: "white",
  },
});
