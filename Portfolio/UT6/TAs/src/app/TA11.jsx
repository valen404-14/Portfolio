import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function TA11() {
    const [imagen, setImagen] = useState(null);
    const [mensajeError, setMensajeError] = useState('');

    async function esperarImagen() {
        setMensajeError('');

        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
            setMensajeError('Permiso denegado: no se puede acceder a la cámara');
            return;
        }

        try {
            const resultado = await ImagePicker.launchCameraAsync({});
            if (!resultado.canceled) {
                setImagen(resultado.assets[0].uri);
            }
        } catch (error) {
            setMensajeError('No se pudo obtener la imagen');
        }
    }

    return (
        <View style={styles.contenedor}>
            <TouchableOpacity onPress={esperarImagen} style={styles.boton}>
                <Text>Seleccionar una imagen</Text>
            </TouchableOpacity>

            {mensajeError !== '' && <Text>{mensajeError}</Text>}

            {imagen && (
                <Image source={{ uri: imagen }} style={{ width: 400, height: 300 }} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    contenedor: {
        flex: 1,
        padding: 20,
        backgroundColor: '#e8f1fb',
    },
    textoTA10: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'blue',
        marginBottom: 20,
    },
    cajaInfo: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 5,
    },
    texto: {
        fontSize: 16,
        marginVertical: 4,
    },
    cajaError: {
        backgroundColor: 'red',
        padding: 14,
        borderRadius: 5,
    },
    textoError: {
        color: 'white',
        fontWeight: 'bold',
    },
    boton: {
        backgroundColor: 'gray',
        padding: 10,
        borderRadius: 15,
        borderColor: 'black',
        borderWidth: 2,
        borderStyle: 'solid',
    },
});