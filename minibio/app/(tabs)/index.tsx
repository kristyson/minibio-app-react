import React, { useState } from "react";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";

export default function App() {
  const [fotoAtual, setFotoAtual] = useState(require("../../assets/images/img.webp"));

  const trocarFoto = () => {
    setFotoAtual(
      fotoAtual === require("../../assets/images/img.webp")
        ? require("../../assets/images/kris.webp")
        : require("../../assets/images/img.webp")
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <TouchableOpacity onPress={trocarFoto}>
          <Image source={fotoAtual} style={styles.foto} />
        </TouchableOpacity>

        <Text style={styles.nome}>KRIS ALPINO</Text>

        <Text style={styles.bio}>
          Iae tudo bem?! Esse foi meu primeiro app feito com React Native e Expo! 👽{"\n"}
          Interessante, e muito divertido criar aplicativos... 😁
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#16162c",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    width: "90%",
  },
  foto: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 16,
  },
  nome: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#20204d",
    marginBottom: 12,
  },
  bio: {
    fontSize: 18,
    color: "#555",
    textAlign: "center",
  },
});
