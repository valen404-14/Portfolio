import { StyleSheet, Text, View, TouchableOpacity, Platform, TextInput } from 'react-native';
import { useState } from 'react';
export default function TA2() {
    const [valor, setValor] = useState('')
    function handleChange(valor) {
        setValor(valor)
    }
    return (
        <View>
            <TextInput placeholder='Ingrese su texto' onChangeText={(text) => handleChange(text)} style={styles.inputTA2}></TextInput>
            <Text style={styles.textoTA2}>Texto escriito: {valor}</Text>
        </View>
    )
}

const styles = StyleSheet.create(
    {
        inputTA2:{
            backgroundColor: '#a1caf1',
            padding: 10,
            margin: 5
        },
        textoTA2: {
            fontSize: 20,
            color: 'blue'
        }
    }
)