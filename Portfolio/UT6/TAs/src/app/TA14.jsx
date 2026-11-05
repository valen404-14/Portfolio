import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function TA14() {
    const [textoActual, setTextoActual] = useState('');
    const [index, setIndex] = useState(0);
    const [tareas, setTareas] = useState([]);

    useEffect(() => {
        cargarTareas();
    }, []);

    async function cargarTareas() {
        try {
            const keys = await AsyncStorage.getAllKeys();
            const datos = await AsyncStorage.multiGet(keys);
            const tareasGuardadas = datos.map(([key, value]) => value || '');
            setTareas(tareasGuardadas);
            setIndex(keys.length);
        } catch (error) {
            console.log('Error al cargar tareas:', error);
        }
    }

    async function handleAddTarea() {
        if (textoActual.trim() === '') return;
        try {
            await AsyncStorage.setItem(
                `tarea_${index}`,
                textoActual
            );
            setTareas([...tareas, textoActual]);
            setTextoActual('');
            setIndex(index + 1);
        } catch (error) {
            console.log('Error al guardar tarea:', error);
        }
    }

    return (
        <View style={{ padding: 20 }}>
            <TextInput
                placeholder="Ingrese su texto"
                style={styles.inputTA2}
                value={textoActual}
                onChangeText={setTextoActual}
            />
            <TouchableOpacity
                onPress={handleAddTarea}
                style={styles.boton}
            >
                <Text style={{ color: 'white' }}>
                    Añadir tarea
                </Text>
            </TouchableOpacity>
            <Text
                style={[
                    styles.textoTA2,
                    { marginTop: 20 },
                ]}>
                Tareas escritas:
            </Text>
            {tareas.map((tarea, index) => (
                <View
                    key={index}
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginVertical: 5,
                    }}>
                    <Text style={{ fontSize: 16 }}>
                        - {tarea}
                    </Text>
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
});