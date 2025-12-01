// screens/Signup.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { supabase } from '../lib/supabase';

export default function Signup({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function sanitize() {
    setNome((v) => v.trim());
    setEmail((v) => v.trim().toLowerCase());
    setSenha((v) => v.trim());
  }

  async function handleSignUp() {
    try {
      sanitize();

      const { data, error } = await supabase
        .from('usuarios')
        .insert([{nome: nome, email:email, senha:senha}])
        .select('*')

      if(!error){
        console.log(data)
        navigation.navigate('Success')
      }

    } catch (e) {
      window.alert('Erro' + String(e?.message ?? e));
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Criar Conta</Text>

      <Text style={styles.label}>Nome</Text>
      <TextInput
        style={styles.input}
        placeholder="Seu nome completo"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="voce@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Mínimo 6 caracteres"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Pressable style={styles.btn} onPress={handleSignUp}>
        <Text style={styles.btnTxt}>Cadastrar</Text>
      </Pressable>

      <Pressable
        onPress={() => navigation.navigate('Login')}
        style={{ marginTop: 12 }}>
        <Text style={{ textAlign: 'center' }}>
          Já tem conta? <Text style={{ fontWeight: '700' }}>Entrar</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, gap: 8 },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
    textAlign: 'center',
  },
  label: { fontWeight: '700', marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#000', padding: 12 },
  btn: { backgroundColor: '#111', padding: 14, marginTop: 16 },
  btnTxt: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});
