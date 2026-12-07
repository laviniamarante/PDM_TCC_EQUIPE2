import React, { useState, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { supabase } from "../lib/supabase";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import Fontisto from "@expo/vector-icons/Fontisto";
import { router } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  useFocusEffect(
  useCallback(() => {
    setEmail("");
    setSenha("");
    setErro("");
  }, [])
);

async function entrar() {
  setErro("");

  if (!email.trim()) {
    setErro("Digite seu email.");
    return;
  }

  const emailValido = /\S+@\S+\.\S+/;

  if (!emailValido.test(email)) {
    setErro("Digite um email válido.");
    return;
  }

  if (!senha.trim()) {
    setErro("Digite sua senha.");
    return;
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha,
    });

    if (error) {
      setErro("Email ou senha incorretos.");
      return;
    }

    if (data.user) {
      const { data: pessoa, error: erroPessoa } = await supabase
        .from("pessoa")
        .select("perfil")
        .eq("id_auth", data.user.id)
        .single();

      if (erroPessoa || !pessoa) {
        setErro("Não foi possível identificar seu perfil.");
        await supabase.auth.signOut();
        return;
      }

      if (pessoa.perfil === "fiscal" || pessoa.perfil === "diretor") {
        router.replace("/(tabs)/home");
      } else {
        setErro("Este perfil não possui acesso ao aplicativo.");
        await supabase.auth.signOut();
      }
    }
  } catch (error) {
    setErro("Não foi possível realizar o login. Verifique sua conexão.");
  }
}

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require("./assets/logo.png")}
          style={styles.logo}
        />

        <Text style={styles.title}>
          GerencIF
        </Text>

        <Text style={styles.subtitle}>
          Sistema de Gerenciamento de Contratos do IFPB Campus Esperança
        </Text>

        <Text style={styles.label}>
          Email
        </Text>

        <View style={styles.inputContainer}>
          <Fontisto
            name="email"
            size={25}
            color="#006C5B"
          />

          <TextInput
            style={styles.input}
            placeholder="Digite seu email..."
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <Text style={styles.label}>
          Senha
        </Text>

        <View style={styles.inputContainer}>
          <AntDesign
            name="lock"
            size={25}
            color="#006C5B"
          />

          <TextInput
            style={styles.input}
            placeholder="Digite sua senha..."
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />
        </View>

        {erro !== "" && (
          <Text style={styles.erro}>
            {erro}
          </Text>
        )}

        <View style={styles.row}>
          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.link}>
              Esqueci minha senha
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={entrar}
        >
          <Text style={styles.buttonText}>
            Entrar
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "85%",
    height: "80%",
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 0.7,
    borderColor: "#bebcbc",
    padding: 30,
  },

  logo: {
    width: 120,
    height: 120,
    resizeMode: "contain",
    alignSelf: "center",
    marginTop: 5,
    marginBottom: 15,
    marginLeft: 12,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#006C5B",
    textAlign: "center",
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 40,
  },

  label: {
    marginTop: 25,
    fontWeight: "600",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },

  input: {
    flex: 1,
    padding: 12,
  },

  erro: {
    color: "#e53935",
    marginTop: 10,
    textAlign: "center",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  forgotPassword: {
    padding: 1,
  },

  link: {
    color: "#006C5B",
  },

  button: {
    marginTop: 70,
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#006C5B",
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});

