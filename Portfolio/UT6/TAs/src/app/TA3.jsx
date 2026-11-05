import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';

export default function TA3() {
    const [textoActual, setTextoActual] = useState('');
    const [listaTareas, setListaTareas] = useState([]);

    function handleAddTarea() {
        if (textoActual.trim() === '') return;
        setListaTareas([...listaTareas, textoActual]);
        setTextoActual('');
    }
    function handleEliminar(indexAEliminar) {
        setListaTareas(listaTareas.filter((elemento, index) => index !== indexAEliminar));
    }
    return (
        <View style={{ padding: 20 }}>
            <TextInput
                placeholder='Ingrese su texto'
                style={styles.inputTA2}
                value={textoActual}
                onChangeText={setTextoActual}
            />

            <TouchableOpacity onPress={handleAddTarea} style={styles.boton}>
                <Text style={{ color: 'white' }}>Añadir tarea</Text>
            </TouchableOpacity>

            <Text style={[styles.textoTA2, { marginTop: 20 }]}>Tareas escritas:</Text>
            {listaTareas.map((tarea, index) => (
                <View key={index} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 5 }}>
                    <Text style={{ fontSize: 16 }}>- {tarea}</Text>
                    <TouchableOpacity onPress={() => handleEliminar(index)}>
                        <Text style={{ color: 'red' }}>Eliminar tarea</Text>
                    </TouchableOpacity>
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    inputTA2: {
        backgroundColor: '#a1caf1',
        padding: 10,
        marginVertical: 5,
        borderRadius: 5
    },
    boton: {
        backgroundColor: 'blue',
        padding: 10,
        alignItems: 'center',
        borderRadius: 5
    },
    textoTA2: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'blue'
    }
});