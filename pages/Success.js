import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { useAudioPlayer } from 'expo-audio';

const audioSource = require('../assets/Blizzard_Valley.mp3');

export default function Success({ navigation }) {
  const [tocando, setTocando] = useState(false)
  const player = useAudioPlayer(audioSource);


  function handleAudio(){
    if(tocando === true){
      player.pause()
      setTocando(false)
    }else{
      player.seekTo(0);
      player.play();
      setTocando(true)
    }

  }


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>CONGLATURATIONS!!!! VOCÊ CONSEGUI CRIAR/CADASTRAR NA SUA CONTA. jogue Balatro.</Text>
      <Pressable onPress={()=>{
        handleAudio()
      }}>
        <Image source={{uri: "https://media.tenor.com/fz_NrBPzo7EAAAAj/sonic-dance.gif"}} style={{width: 200, height: 200}} />
      </Pressable>
      <Image source={{uri: "https://media1.tenor.com/m/dOEMOxwirD4AAAAd/goku-dancing.gif"}} style={{width: 200, height: 200}} />
      <Image source={{uri: "https://media1.tenor.com/m/lMi2RHqgBXgAAAAd/gogeta-gogeta-blue.gif"}} style={{width: 200, height: 200}} />
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: { padding: 20, gap: 8, backgroundColor: 'pink' },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 10,
    textAlign: 'center',
  },
  label: { fontWeight: '700', marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#000', padding: 12 },
  btn: { backgroundColor: 'purple', padding: 14, marginTop: 16 },
  btnTxt: { color: '#fff', fontWeight: '800', textAlign: 'center' },
});
