import { useState } from 'react';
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

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function sanitize() {
    setEmail((v) => v.trim().toLowerCase());
    setSenha((v) => v.trim());
  }

  async function handleLogin() {
    try {
      sanitize();

      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .eq('senha', senha)

      if(data.length > 0){
        console.log(data)
        navigation.navigate('Success')
      }

    } catch (e) {
      window.alert('Erro' + String(e?.message ?? e));
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Entrar</Text>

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
        placeholder="Sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Pressable style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnTxt}>Entrar</Text>
      </Pressable>

      <Pressable
        onPress={() => navigation.navigate('Signup')}
        style={{ marginTop: 12 }}>
        <Text style={{ textAlign: 'center' }}>
          Não tem conta? <Text style={{ fontWeight: '700' }}>Criar Conta</Text>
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
