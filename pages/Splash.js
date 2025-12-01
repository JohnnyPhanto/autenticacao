import { View, Text, StyleSheet, Image, Pressable } from 'react-native';

export default function Splash({ navigation }) {
  return (
    <View style={styles.container}>
      {/*
      
      <Image
      source={{ uri: 'https://', }}
      style={styles.logo}
      />
      
      */}
      <Text style={styles.title}>Autenticação</Text>
      <View style={styles.row}>
        <Pressable
          style={styles.btn}
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.btnTxt}>Entrar</Text>
        </Pressable>
        <Pressable
          style={styles.btnOutline}
          onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.btnOutlineTxt}>Criar Conta</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 24,
    textAlign: 'center',
  },
  row: { flexDirection: 'row', gap: 10 },
  btn: {
    backgroundColor: '#111',
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  btnTxt: { color: '#fff', fontWeight: '700' },
  btnOutline: {
    borderWidth: 2,
    borderColor: '#111',
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  btnOutlineTxt: { color: '#111', fontWeight: '700' },
  logo: { width: 120, height: 120, marginBottom: 16 },
});
