import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import { useState } from 'react';

export default function TA1() {
    const [contador, setContador] = useState(0);
    function aumentar() {
        setContador(contador + 1)
    }
    function disminuir() {
        setContador(contador - 1)
    }
    return (
        <View>
            <Text style={styles.contador}>Contador: {contador}</Text>
            <TouchableOpacity onPress={aumentar} style={styles.botonTA1}><Text>Aumentar contador</Text>
                </TouchableOpacity>
            <TouchableOpacity onPress={disminuir} style={styles.botonTA1}><Text>Disminuir contador</Text></TouchableOpacity>
        </View>
    )
}

const styles=StyleSheet.create(
    {
        contador: {
            backgroundColor:'#ff2052',
            padding: 5,
            fontSize: 50,
            margin: 5
        },
        botonTA1:{
            backgroundColor: '#f4c2c2',
            padding: 10,
            margin: 5
        }
    }
)