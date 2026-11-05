import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {
  const values = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅']
  const [currentValue, setCurrentValue] = useState('▷')
  function randomValue() {
    return values[Math.floor(Math.random() * values.length)]
  }
  function handleClick() {
    setCurrentValue(randomValue())
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>ROLL THE DICE</Text>
      <TouchableOpacity onPress={() => handleClick()}>
        <View style={styles.contenedorDado}>
          <Text style={currentValue==='▷'?styles.comenzar:styles.dado}>{currentValue}</Text>
        </View>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e2cbf1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dado: {
    fontSize: 300,
    justifySelf: 'center',
    alignSelf: 'center',
    color: '#d01f87',
    margin:0,
  },
  titulo: {
    margin: 30,
    marginBottom: 0,
    fontSize: 30,
    color: '#d01f87',
    fontWeight: 900,
    fontSize: 40,
  },
  contenedorDado:{
    backgroundColor: '#ffc9e9',
    width: 325,
    borderRadius: 100,
    marginTop: 25
  },
  comenzar:{
    fontSize: 300,
    justifySelf: 'center',
    alignSelf: 'center',
    color: '#d01f87',
    marginBottom: 40,
    marginTop: 0,
    marginLeft: 20
  }
});
