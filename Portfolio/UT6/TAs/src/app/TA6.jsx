import { StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native';
import { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

export default function TA6() {
    const [textoActual, setTextoActual] = useState('');
    const [listaTareas, setListaTareas] = useState([]);

    function handleAddTarea() {
        if (textoActual.trim() === '') return;
        setListaTareas([...listaTareas, { id: Date.now().toString(), texto: textoActual }]);
        setTextoActual('');
    }

    function handleEliminar(idAEliminar) {
        setListaTareas((actuales) => actuales.filter((tarea) => tarea.id !== idAEliminar));
    }

    const renderAccionDerecha = () => (
        <View style={[styles.accionEliminar, { alignItems: 'flex-end' }]}>
            <Text style={styles.textoAccion}>Eliminar</Text>
        </View>
    );

    const renderAccionIzquierda = () => (
        <View style={[styles.accionEliminar, { alignItems: 'flex-start' }]}>
            <Text style={styles.textoAccion}>Eliminar</Text>
        </View>
    );

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View style={{ padding: 20 }}>
                <TextInput
                    placeholder="Ingrese su texto"
                    style={styles.inputTA2}
                    value={textoActual}
                    onChangeText={setTextoActual}
                />

                <TouchableOpacity onPress={handleAddTarea} style={styles.boton}>
                    <Text style={{ color: 'white' }}>Añadir tarea</Text>
                </TouchableOpacity>

                <Text style={[styles.textoTA2, { marginTop: 20 }]}>Tareas escritas:</Text>

                {listaTareas.map((tarea) => (
                    <Swipeable
                        key={tarea.id}
                        renderRightActions={renderAccionDerecha}
                        renderLeftActions={renderAccionIzquierda}
                        rightThreshold={40}
                        leftThreshold={40}
                        overshootRight={false}
                        overshootLeft={false}
                        onSwipeableOpen={() => handleEliminar(tarea.id)}
                    >
                        <View style={styles.fila}>
                            <Text style={{ fontSize: 16 }}>- {tarea.texto}</Text>
                        </View>
                    </Swipeable>
                ))}
            </View>
        </GestureHandlerRootView>
    );
}

const styles = StyleSheet.create({
    inputTA2: {
        backgroundColor: '#a1caf1',
        padding: 10,
        marginVertical: 5,
        borderRadius: 5,
    },
    boton: {
        backgroundColor: 'blue',
        padding: 10,
        alignItems: 'center',
        borderRadius: 5,
    },
    textoTA2: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'blue',
    },
    fila: {
        backgroundColor: '#fff',
        padding: 14,
        marginVertical: 5,
    },
    accionEliminar: {
        flex: 1,
        backgroundColor: 'red',
        justifyContent: 'center',
        paddingHorizontal: 20,
        marginVertical: 5,
    },
    textoAccion: {
        color: 'white',
        fontWeight: 'bold',
    },
});